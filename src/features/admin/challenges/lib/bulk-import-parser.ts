import JSZip from 'jszip'
import type { Attachment } from '@/shared/types'
import type { BulkImportChallengeItem } from '../types'

/**
 * Normalizes user-input GitHub URL to a direct raw.githubusercontent.com URL
 * Examples:
 * https://github.com/user/repo/tree/main/ITFEST -> https://raw.githubusercontent.com/user/repo/main/ITFEST
 * https://github.com/user/repo/blob/main/ITFEST -> https://raw.githubusercontent.com/user/repo/main/ITFEST
 * https://github.com/user/repo -> https://raw.githubusercontent.com/user/repo/main
 * https://raw.githubusercontent.com/user/repo/main/ITFEST -> https://raw.githubusercontent.com/user/repo/main/ITFEST
 */
export function normalizeGitHubBaseUrl(inputUrl: string): string {
  const trimmed = inputUrl.trim().replace(/\/+$/, '')
  if (!trimmed) return ''

  // Already raw url
  if (trimmed.startsWith('https://raw.githubusercontent.com/')) {
    return trimmed
  }

  // GitHub tree or blob URL: https://github.com/owner/repo/(tree|blob)/branch/optional/subpath
  const treeMatch = trimmed.match(/^https?:\/\/github\.com\/([^/]+)\/([^/]+)\/(?:tree|blob)\/([^/]+)(?:\/(.*))?$/i)
  if (treeMatch) {
    const [, owner, repo, branch, subpath] = treeMatch
    return `https://raw.githubusercontent.com/${owner}/${repo}/${branch}${subpath ? `/${subpath}` : ''}`
  }

  // GitHub base repo URL: https://github.com/owner/repo
  const repoMatch = trimmed.match(/^https?:\/\/github\.com\/([^/]+)\/([^/]+)$/i)
  if (repoMatch) {
    const [, owner, repo] = repoMatch
    return `https://raw.githubusercontent.com/${owner}/${repo}/main`
  }

  return trimmed
}

/**
 * Auto-derives difficulty based on challenge points
 */
export function getDifficultyFromPoints(points: number): string {
  if (points <= 100) return 'Easy'
  if (points <= 300) return 'Medium'
  return 'Hard'
}

/**
 * Fuzzy matches category name to existing database categories
 */
export function matchCategory(rawCategory: string, availableCategories: string[]): string {
  if (!rawCategory) return availableCategories[0] || 'Web Exploitation'
  const norm = rawCategory.trim().toLowerCase()

  // 1. Exact case-insensitive match
  const exact = availableCategories.find(c => c.toLowerCase() === norm)
  if (exact) return exact

  // 2. Common CTF category aliases
  const aliases: Record<string, string[]> = {
    binary: ['binary exploitation', 'pwn', 'binary'],
    pwn: ['binary exploitation', 'pwn', 'binary'],
    crypto: ['cryptography', 'crypto'],
    cryptography: ['cryptography', 'crypto'],
    forensic: ['forensics', 'forensic', 'digital forensics'],
    forensics: ['forensics', 'forensic', 'digital forensics'],
    reverse: ['reverse engineering', 'reverse', 'reversing'],
    reversing: ['reverse engineering', 'reverse', 'reversing'],
    web: ['web exploitation', 'web'],
    osint: ['osint', 'open source intelligence'],
    misc: ['miscellaneous', 'misc'],
  }

  const aliasTargets = aliases[norm] || [norm]

  for (const target of aliasTargets) {
    const matched = availableCategories.find(c => c.toLowerCase().includes(target) || target.includes(c.toLowerCase()))
    if (matched) return matched
  }

  // Capitalize first letter of each word as fallback
  return norm.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')
}

/**
 * Constructs raw GitHub URL for an attachment file
 */
export function constructAttachmentUrl(baseUrl: string, category: string, challengeName: string, fileName: string): string {
  const cleanBase = baseUrl.replace(/\/+$/, '')
  if (!cleanBase) return fileName

  // Encode path components safely
  const encCategory = encodeURIComponent(category.trim())
  const encChall = encodeURIComponent(challengeName.trim())
  const encFile = encodeURIComponent(fileName.trim())

  return `${cleanBase}/${encCategory}/${encChall}/${encFile}`
}

export type ParsedMarkdownResult = {
  title?: string
  category?: string
  points?: number
  author?: string
  description?: string
  attachments?: string[]
  flag?: string
}

/**
 * Parses a challenge README.md / markdown file
 */
export function parseMarkdownChallenge(content: string): ParsedMarkdownResult {
  const result: ParsedMarkdownResult = {}

  // Title: # <Title>
  const titleMatch = content.match(/^#\s+(.+)$/m)
  if (titleMatch) {
    result.title = titleMatch[1].trim()
  }

  // Category: - **Kategori:** <cat> or - **Category:** <cat>
  const catMatch = content.match(/[-*]\s*\*\*(?:Kategori|Category):\*\*\s*(.+)$/mi)
  if (catMatch) {
    result.category = catMatch[1].trim()
  }

  // Points: - **Poin:** <pts> or - **Points:** <pts>
  const ptsMatch = content.match(/[-*]\s*\*\*(?:Poin|Points|Value):\*\*\s*(\d+)/mi)
  if (ptsMatch) {
    result.points = parseInt(ptsMatch[1], 10)
  }

  // Author: - **Author:** <name>
  const authorMatch = content.match(/[-*]\s*\*\*(?:Author|Pembuat):\*\*\s*(.+)$/mi)
  if (authorMatch) {
    result.author = authorMatch[1].trim()
  }

  // Description: Section under ## Deskripsi Soal / ## Description
  const descMatch = content.match(/##\s*(?:Deskripsi Soal|Description|Deskripsi)[\r\n]+([\s\S]*?)(?=[\r\n]+##|$)/i)
  if (descMatch) {
    result.description = descMatch[1].trim()
  }

  // Attachments: Section under ## Lampiran (Attachments)
  const attachMatch = content.match(/##\s*(?:Lampiran|Attachments|Lampiran \(Attachments\))[\r\n]+([\s\S]*?)(?=[\r\n]+##|$)/i)
  if (attachMatch) {
    const attachBlock = attachMatch[1]
    const files: string[] = []
    // Match Markdown links: [filename](./filename)
    const linkRegex = /\[([^\]]+)\]\(([^)]+)\)/g
    let m
    while ((m = linkRegex.exec(attachBlock)) !== null) {
      const rawHref = m[2].trim()
      const cleanedName = rawHref.replace(/^(\.\/|\/)/, '')
      if (cleanedName) files.push(cleanedName)
    }
    // Also match raw bullet items if no links found: - filename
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

  // Flag: Section under ## Flag
  const flagMatch = content.match(/##\s*Flag[\r\n]+([\s\S]*?)(?=[\r\n]+##|$)/i)
  if (flagMatch) {
    const rawFlag = flagMatch[1].trim()
    const isUnsolved = rawFlag.toLowerCase().includes('belum diselesaikan') ||
      rawFlag.toLowerCase().includes('belum ada') ||
      rawFlag.startsWith('*(') ||
      rawFlag === ''
    if (!isUnsolved) {
      // Pick first non-empty line or flag format
      const flagLines = rawFlag.split(/[\r\n]+/).map(l => l.trim()).filter(Boolean)
      if (flagLines.length > 0) {
        result.flag = flagLines[0]
      }
    }
  }

  return result
}

export type ParseImportOptions = {
  baseUrl: string
  eventId: string | null
  availableCategories: string[]
}

/**
 * Parses challenge data from an uploaded .zip file
 */
export async function parseChallengesFromZip(
  file: File | Blob,
  options: ParseImportOptions
): Promise<BulkImportChallengeItem[]> {
  const zip = new JSZip()
  const loadedZip = await zip.loadAsync(file)
  const normBaseUrl = normalizeGitHubBaseUrl(options.baseUrl)

  // 1. Look for challenges_summary.json anywhere in the zip
  let summaryJson: any[] | null = null
  const summaryFile = Object.values(loadedZip.files).find(
    f => !f.dir && f.name.endsWith('challenges_summary.json')
  )

  if (summaryFile) {
    try {
      const text = await summaryFile.async('text')
      summaryJson = JSON.parse(text)
    } catch (e) {
      console.warn('Failed to parse challenges_summary.json in zip', e)
    }
  }

  // 2. Map all markdown files in zip: path -> content
  const markdownFiles: Record<string, { path: string, content: string }> = {}
  for (const [relativePath, zipEntry] of Object.entries(loadedZip.files)) {
    if (!zipEntry.dir && (relativePath.endsWith('README.md') || relativePath.endsWith('.md'))) {
      const content = await zipEntry.async('text')
      markdownFiles[relativePath] = { path: relativePath, content }
    }
  }

  const items: BulkImportChallengeItem[] = []

  // If challenges_summary.json exists, use it as primary index and enrich with README.md
  if (Array.isArray(summaryJson) && summaryJson.length > 0) {
    for (const item of summaryJson) {
      const rawName = String(item.name || item.title || '').trim()
      const rawCategory = String(item.category || '').trim()
      const points = Number(item.value ?? item.points ?? 100)
      const rawFlag = item.flag ? String(item.flag).trim() : ''
      const hasRealFlag = Boolean(rawFlag && !rawFlag.toLowerCase().includes('belum'))

      // Try finding corresponding markdown file by name or path
      let desc = item.description ? String(item.description).trim() : ''
      let author = item.author ? String(item.author).trim() : ''
      let files: string[] = Array.isArray(item.files) ? item.files.map(String) : []
      let mdFlag = ''

      // 1. Try path match with normalized slashes
      let matchingMd = Object.values(markdownFiles).find(md => {
        const normPath = md.path.replace(/\\/g, '/').toLowerCase()
        const lowerName = rawName.toLowerCase()
        return normPath.includes(`/${lowerName}/`) || normPath.endsWith(`/${lowerName}.md`)
      })

      // 2. Fallback: match by title header in markdown content
      if (!matchingMd) {
        matchingMd = Object.values(markdownFiles).find(md => {
          const titleMatch = md.content.match(/^#\s+(.+)$/m)
          return titleMatch && titleMatch[1].trim().toLowerCase() === rawName.toLowerCase()
        })
      }

      if (matchingMd) {
        const parsedMd = parseMarkdownChallenge(matchingMd.content)
        if (parsedMd.description) desc = parsedMd.description
        if (parsedMd.author) author = parsedMd.author
        if (parsedMd.flag) mdFlag = parsedMd.flag
        if (files.length === 0 && parsedMd.attachments && parsedMd.attachments.length > 0) {
          files = parsedMd.attachments
        }
      }

      const finalFlag = hasRealFlag ? rawFlag : (mdFlag || '')
      const flagExists = Boolean(finalFlag)
      const placeholderFlag = flagExists ? finalFlag : `FLAG{TODO_${rawName.toUpperCase().replace(/[^A-Z0-9]/g, '_')}}`

      // Build attachments
      const attachments: Attachment[] = files.map(filename => ({
        name: filename,
        url: constructAttachmentUrl(normBaseUrl, rawCategory, rawName, filename),
        type: 'file'
      }))

      const mappedCategory = matchCategory(rawCategory, options.availableCategories)
      const difficulty = getDifficultyFromPoints(points)

      items.push({
        id: String(item.id || ''),
        title: rawName,
        author: author,
        description: desc || `Tantangan ${rawName} (${mappedCategory})`,
        category: mappedCategory,
        points: points,
        difficulty: difficulty,
        flag: placeholderFlag,
        hasFlag: flagExists,
        attachments: attachments,
        is_active: flagExists, // If no real flag, start as draft (inactive)
        event_id: options.eventId
      })
    }
  } else {
    // If no summary JSON, parse each README.md found
    for (const { path: mdPath, content } of Object.values(markdownFiles)) {
      // Ignore root README if it's just general info
      const parsed = parseMarkdownChallenge(content)
      if (!parsed.title && !parsed.description) continue

      // Extract category & challenge name from path if not in markdown
      // e.g., ITFEST/binary/BENTENG BERLAPIS/README.md -> category: binary, chall: BENTENG BERLAPIS
      const parts = mdPath.split('/').filter(Boolean)
      let derivedCat = parsed.category || ''
      let derivedTitle = parsed.title || ''

      if (parts.length >= 2) {
        const folderName = parts[parts.length - 2]
        if (!derivedTitle) derivedTitle = folderName
        if (!derivedCat && parts.length >= 3) {
          derivedCat = parts[parts.length - 3]
        }
      }

      if (!derivedTitle) continue

      const points = parsed.points ?? 100
      const flagExists = Boolean(parsed.flag)
      const placeholderFlag = flagExists ? parsed.flag! : `FLAG{TODO_${derivedTitle.toUpperCase().replace(/[^A-Z0-9]/g, '_')}}`

      const rawFiles = parsed.attachments || []
      const mappedCategory = matchCategory(derivedCat, options.availableCategories)

      const attachments: Attachment[] = rawFiles.map(filename => ({
        name: filename,
        url: constructAttachmentUrl(normBaseUrl, derivedCat, derivedTitle, filename),
        type: 'file'
      }))

      items.push({
        title: derivedTitle,
        author: parsed.author || '',
        description: parsed.description || `Tantangan ${derivedTitle}`,
        category: mappedCategory,
        points: points,
        difficulty: getDifficultyFromPoints(points),
        flag: placeholderFlag,
        hasFlag: flagExists,
        attachments: attachments,
        is_active: flagExists,
        event_id: options.eventId
      })
    }
  }

  return items
}

/**
 * Parses challenge data from raw JSON content
 */
export function parseChallengesFromJson(
  jsonText: string,
  options: ParseImportOptions
): BulkImportChallengeItem[] {
  const normBaseUrl = normalizeGitHubBaseUrl(options.baseUrl)
  const parsed = JSON.parse(jsonText)
  const rawList: any[] = Array.isArray(parsed) ? parsed : (parsed.challenges || [parsed])

  const items: BulkImportChallengeItem[] = []

  for (const item of rawList) {
    const rawName = String(item.name || item.title || '').trim()
    if (!rawName) continue

    const rawCategory = String(item.category || '').trim()
    const points = Number(item.value ?? item.points ?? 100)
    const rawFlag = item.flag ? String(item.flag).trim() : ''
    const hasRealFlag = Boolean(rawFlag && !rawFlag.toLowerCase().includes('belum'))
    const flagPlaceholder = hasRealFlag ? rawFlag : `FLAG{TODO_${rawName.toUpperCase().replace(/[^A-Z0-9]/g, '_')}}`

    let attachments: Attachment[] = []
    if (Array.isArray(item.attachments)) {
      attachments = item.attachments
    } else if (Array.isArray(item.files)) {
      attachments = item.files.map((filename: string) => ({
        name: filename,
        url: constructAttachmentUrl(normBaseUrl, rawCategory, rawName, filename),
        type: 'file'
      }))
    }

    const mappedCategory = matchCategory(rawCategory, options.availableCategories)
    const difficulty = item.difficulty || getDifficultyFromPoints(points)

    items.push({
      id: item.id ? String(item.id) : undefined,
      title: rawName,
      author: item.author || '',
      description: item.description || `Tantangan ${rawName} (${mappedCategory})`,
      category: mappedCategory,
      points: points,
      difficulty: difficulty,
      flag: flagPlaceholder,
      hasFlag: hasRealFlag,
      attachments: attachments,
      is_active: item.is_active !== undefined ? Boolean(item.is_active) : hasRealFlag,
      event_id: item.event_id ?? options.eventId
    })
  }

  return items
}
