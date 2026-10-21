#!/usr/bin/env node

/**
 * TDCTF - Bulk Challenge Importer CLI
 * 
 * Usage:
 *   node scripts/import-challenges.mjs --folder "C:\Users\...\ITFEST" --github "https://github.com/user/repo/tree/main/ITFEST"
 * 
 * Or run interactively:
 *   node scripts/import-challenges.mjs
 */

import fs from 'fs'
import path from 'path'
import readline from 'readline'
import { createClient } from '@supabase/supabase-js'

// Simple ANSI color helpers
const color = {
  green: (text) => `\x1b[32m${text}\x1b[0m`,
  yellow: (text) => `\x1b[33m${text}\x1b[0m`,
  cyan: (text) => `\x1b[36m${text}\x1b[0m`,
  red: (text) => `\x1b[31m${text}\x1b[0m`,
  bold: (text) => `\x1b[1m${text}\x1b[0m`,
  dim: (text) => `\x1b[2m${text}\x1b[0m`,
}

function ask(query) {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  })
  return new Promise((resolve) =>
    rl.question(query, (ans) => {
      rl.close()
      resolve(ans.trim())
    })
  )
}

function normalizeGitHubBaseUrl(inputUrl) {
  const trimmed = (inputUrl || '').trim().replace(/\/+$/, '')
  if (!trimmed) return ''

  if (trimmed.startsWith('https://raw.githubusercontent.com/')) {
    return trimmed
  }

  const treeMatch = trimmed.match(/^https?:\/\/github\.com\/([^/]+)\/([^/]+)\/(?:tree|blob)\/([^/]+)(?:\/(.*))?$/i)
  if (treeMatch) {
    const [, owner, repo, branch, subpath] = treeMatch
    return `https://raw.githubusercontent.com/${owner}/${repo}/${branch}${subpath ? `/${subpath}` : ''}`
  }

  const repoMatch = trimmed.match(/^https?:\/\/github\.com\/([^/]+)\/([^/]+)$/i)
  if (repoMatch) {
    const [, owner, repo] = repoMatch
    return `https://raw.githubusercontent.com/${owner}/${repo}/main`
  }

  return trimmed
}

function constructAttachmentUrl(baseUrl, category, challengeName, fileName) {
  const cleanBase = baseUrl.replace(/\/+$/, '')
  if (!cleanBase) return fileName
  const encCategory = encodeURIComponent(category.trim())
  const encChall = encodeURIComponent(challengeName.trim())
  const encFile = encodeURIComponent(fileName.trim())
  return `${cleanBase}/${encCategory}/${encChall}/${encFile}`
}

function getDifficultyFromPoints(points) {
  if (points <= 100) return 'Easy'
  if (points <= 300) return 'Medium'
  return 'Hard'
}

function parseMarkdownChallenge(content) {
  const result = {}

  const titleMatch = content.match(/^#\s+(.+)$/m)
  if (titleMatch) result.title = titleMatch[1].trim()

  const catMatch = content.match(/[-*]\s*\*\*(?:Kategori|Category):\*\*\s*(.+)$/mi)
  if (catMatch) result.category = catMatch[1].trim()

  const ptsMatch = content.match(/[-*]\s*\*\*(?:Poin|Points|Value):\*\*\s*(\d+)/mi)
  if (ptsMatch) result.points = parseInt(ptsMatch[1], 10)

  const authorMatch = content.match(/[-*]\s*\*\*(?:Author|Pembuat):\*\*\s*(.+)$/mi)
  if (authorMatch) result.author = authorMatch[1].trim()

  const descMatch = content.match(/##\s*(?:Deskripsi Soal|Description|Deskripsi)[\r\n]+([\s\S]*?)(?=[\r\n]+##|$)/i)
  if (descMatch) result.description = descMatch[1].trim()

  const attachMatch = content.match(/##\s*(?:Lampiran|Attachments|Lampiran \(Attachments\))[\r\n]+([\s\S]*?)(?=[\r\n]+##|$)/i)
  if (attachMatch) {
    const attachBlock = attachMatch[1]
    const files = []
    const linkRegex = /\[([^\]]+)\]\(([^)]+)\)/g
    let m
    while ((m = linkRegex.exec(attachBlock)) !== null) {
      const rawHref = m[2].trim()
      const cleanedName = rawHref.replace(/^(\.\/|\/)/, '')
      if (cleanedName) files.push(cleanedName)
    }
    if (files.length === 0) {
      const bulletRegex = /[-*]\s+([^\r\n]+)/g
      while ((m = bulletRegex.exec(attachBlock)) !== null) {
        const item = m[1].trim()
        if (item && !item.toLowerCase().includes('tidak ada')) {
          files.push(item)
        }
      }
    }
    result.attachments = files
  }

  const flagMatch = content.match(/##\s*Flag[\r\n]+([\s\S]*?)(?=[\r\n]+##|$)/i)
  if (flagMatch) {
    const rawFlag = flagMatch[1].trim()
    const isUnsolved = rawFlag.toLowerCase().includes('belum diselesaikan') ||
      rawFlag.toLowerCase().includes('belum ada') ||
      rawFlag.startsWith('*(') ||
      rawFlag === ''
    if (!isUnsolved) {
      const flagLines = rawFlag.split(/[\r\n]+/).map(l => l.trim()).filter(Boolean)
      if (flagLines.length > 0) result.flag = flagLines[0]
    }
  }

  return result
}

// Load env variables from .env.local
function loadEnv() {
  const envPath = path.resolve(process.cwd(), '.env.local')
  if (fs.existsSync(envPath)) {
    const content = fs.readFileSync(envPath, 'utf8')
    content.split(/\r?\n/).forEach((line) => {
      const match = line.match(/^\s*([\w.-]+)\s*=\s*(.*)?\s*$/)
      if (match) {
        const key = match[1]
        let val = match[2] || ''
        if (val.startsWith('"') && val.endsWith('"')) val = val.slice(1, -1)
        if (!process.env[key]) process.env[key] = val
      }
    })
  }
}

async function main() {
  console.log(color.bold(color.cyan('\n🚀 TDCTF - Bulk Challenge Importer CLI\n')))
  loadEnv()

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

  if (!supabaseUrl || !supabaseAnonKey) {
    console.error(color.red('❌ Error: Supabase credentials not found in .env.local'))
    process.exit(1)
  }

  // Parse args
  const args = process.argv.slice(2)
  let folderArg = ''
  let githubArg = ''
  let eventArg = null
  let emailArg = ''
  let passArg = ''

  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--folder' && args[i + 1]) folderArg = args[++i]
    if (args[i] === '--github' && args[i + 1]) githubArg = args[++i]
    if (args[i] === '--event' && args[i + 1]) eventArg = args[++i]
    if (args[i] === '--email' && args[i + 1]) emailArg = args[++i]
    if (args[i] === '--password' && args[i + 1]) passArg = args[++i]
  }

  // Interactive prompts if missing
  if (!folderArg) {
    folderArg = await ask(color.yellow('📁 Masukkan path folder tantangan: '))
  }

  if (!folderArg || !fs.existsSync(folderArg)) {
    console.error(color.red(`❌ Folder tidak ditemukan: ${folderArg}`))
    process.exit(1)
  }

  if (!githubArg) {
    githubArg = await ask(color.yellow('🌐 Masukkan Base URL GitHub Repository (e.g. https://github.com/user/repo/tree/main/ITFEST): '))
  }

  const rawBaseUrl = normalizeGitHubBaseUrl(githubArg)
  console.log(color.dim(`   → Raw URL Lampiran: ${rawBaseUrl}`))

  // Prompt admin login if needed
  if (!emailArg) {
    emailArg = await ask(color.yellow('👤 Email Admin TDCTF: '))
  }
  if (!passArg) {
    passArg = await ask(color.yellow('🔑 Password Admin: '))
  }

  const supabase = createClient(supabaseUrl, supabaseAnonKey)

  console.log(color.dim('\n⏳ Mengautentikasi ke Supabase...'))
  const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
    email: emailArg,
    password: passArg,
  })

  if (authError || !authData.session) {
    console.error(color.red(`❌ Login gagal: ${authError?.message || 'Invalid credentials'}`))
    process.exit(1)
  }
  console.log(color.green(`✓ Berhasil login sebagai: ${authData.user.email}`))

  // Fetch available categories and events
  const { data: categoriesData } = await supabase.from('categories').select('name')
  const availableCategories = (categoriesData || []).map((c) => c.name)

  const { data: eventsData } = await supabase.from('events').select('id, name')
  const events = eventsData || []

  if (!eventArg && events.length > 0) {
    console.log('\nPilihan Event:')
    console.log('  [0] Tantangan Utama Platform (Global / Main)')
    events.forEach((ev, idx) => {
      console.log(`  [${idx + 1}] ${ev.name} (ID: ${ev.id})`)
    })
    const evChoice = await ask(color.yellow('Pilih nomor event [0]: '))
    const choiceNum = parseInt(evChoice, 10)
    if (choiceNum > 0 && choiceNum <= events.length) {
      eventArg = events[choiceNum - 1].id
      console.log(color.green(`✓ Target Event: ${events[choiceNum - 1].name}`))
    } else {
      eventArg = null
      console.log(color.green('✓ Target Event: Main / Global'))
    }
  }

  // Scan folder
  console.log(color.cyan(`\n🔍 Membaca isi folder: ${folderArg}...`))
  const summaryJsonPath = path.join(folderArg, 'challenges_summary.json')
  let summary = null
  if (fs.existsSync(summaryJsonPath)) {
    try {
      summary = JSON.parse(fs.readFileSync(summaryJsonPath, 'utf8'))
      console.log(color.green(`✓ challenges_summary.json ditemukan (${summary.length} item)`))
    } catch (e) {
      console.warn(color.yellow('! Gagal membaca challenges_summary.json, beralih ke scan folder manual.'))
    }
  }

  // Recursive scan for markdown files
  function findMarkdownFiles(dir) {
    let results = []
    const list = fs.readdirSync(dir)
    for (const file of list) {
      const fullPath = path.join(dir, file)
      const stat = fs.statSync(fullPath)
      if (stat && stat.isDirectory()) {
        results = results.concat(findMarkdownFiles(fullPath))
      } else if (file.endsWith('.md')) {
        results.push(fullPath)
      }
    }
    return results
  }

  const mdFiles = findMarkdownFiles(folderArg)
  console.log(color.dim(`✓ Menemukan ${mdFiles.length} file README/markdown tantangan.`))

  const challengesToImport = []

  if (Array.isArray(summary) && summary.length > 0) {
    for (const item of summary) {
      const rawName = String(item.name || item.title || '').trim()
      const rawCategory = String(item.category || '').trim()
      const points = Number(item.value ?? item.points ?? 100)
      const rawFlag = item.flag ? String(item.flag).trim() : ''
      const hasRealFlag = Boolean(rawFlag && !rawFlag.toLowerCase().includes('belum'))

      let desc = item.description ? String(item.description).trim() : ''
      let files = Array.isArray(item.files) ? item.files.map(String) : []
      let mdFlag = ''

      // Find matching md file by normalized path or content header
      let matchingMd = mdFiles.find((f) => {
        const norm = f.split(path.sep).join('/').toLowerCase()
        const lowerName = rawName.toLowerCase()
        return norm.includes('/' + lowerName + '/') || norm.endsWith('/' + lowerName + '.md')
      })

      if (!matchingMd) {
        matchingMd = mdFiles.find((f) => {
          const content = fs.readFileSync(f, 'utf8')
          const titleMatch = content.match(/^#\s+(.+)$/m)
          return titleMatch && titleMatch[1].trim().toLowerCase() === rawName.toLowerCase()
        })
      }

      if (matchingMd) {
        const parsedMd = parseMarkdownChallenge(fs.readFileSync(matchingMd, 'utf8'))
        if (parsedMd.description) desc = parsedMd.description
        if (parsedMd.flag) mdFlag = parsedMd.flag
        if (files.length === 0 && parsedMd.attachments) files = parsedMd.attachments
      }

      const finalFlag = hasRealFlag ? rawFlag : (mdFlag || '')
      const flagExists = Boolean(finalFlag)
      const placeholderFlag = flagExists ? finalFlag : `FLAG{TODO_${rawName.toUpperCase().replace(/[^A-Z0-9]/g, '_')}}`

      const attachments = files.map((filename) => ({
        name: filename,
        url: constructAttachmentUrl(rawBaseUrl, rawCategory, rawName, filename),
        type: 'file',
      }))

      // Category matching
      const mappedCategory = availableCategories.find(c => c.toLowerCase().includes(rawCategory.toLowerCase())) || rawCategory

      challengesToImport.push({
        title: rawName,
        description: desc || `Tantangan ${rawName} (${mappedCategory})`,
        category: mappedCategory,
        points: points,
        difficulty: getDifficultyFromPoints(points),
        flag: placeholderFlag,
        hasFlag: flagExists,
        attachments: attachments,
        is_active: flagExists,
      })
    }
  }

  console.log(color.bold(`\nSiap mengimpor ${challengesToImport.length} tantangan.`))
  const confirm = await ask(color.yellow('Lanjutkan import ke platform? (y/N): '))
  if (confirm.toLowerCase() !== 'y') {
    console.log(color.dim('Import dibatalkan.'))
    process.exit(0)
  }

  console.log(color.cyan('\n⏳ Memulai proses import...'))
  let successCount = 0
  let failCount = 0

  for (let i = 0; i < challengesToImport.length; i++) {
    const ch = challengesToImport[i]
    process.stdout.write(`[${i + 1}/${challengesToImport.length}] Mengunggah: ${ch.title}... `)

    try {
      const { data, error } = await supabase.rpc('add_challenge', {
        p_title: ch.title,
        p_description: ch.description,
        p_category: ch.category,
        p_points: ch.points,
        p_max_points: ch.points,
        p_flag: ch.flag,
        p_difficulty: ch.difficulty,
        p_hint: null,
        p_attachments: ch.attachments,
        p_is_dynamic: false,
        p_is_maintenance: false,
        p_min_points: 0,
        p_decay_per_solve: 0,
        p_event_id: eventArg,
        p_flag_placeholder: !ch.hasFlag,
        p_services: [],
      })

      if (error) {
        throw error
      }

      // If inactive, set active = false
      if (!ch.is_active && data) {
        await supabase.from('challenges').update({ is_active: false }).eq('id', data)
      }

      console.log(color.green(`✓ Sukses (${ch.points} pts, ${ch.is_active ? 'Aktif' : 'Draft'})`))
      successCount++
    } catch (err) {
      console.log(color.red(`❌ Gagal: ${err.message}`))
      failCount++
    }
  }

  console.log(color.bold(color.green(`\n🎉 Selesai! ${successCount} berhasil diimpor, ${failCount} gagal.`)))
}

main().catch((err) => {
  console.error(color.red('Fatal error:'), err)
  process.exit(1)
})
