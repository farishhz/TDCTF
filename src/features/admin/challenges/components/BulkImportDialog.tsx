'use client'

import React, { useState, useId } from 'react'
import {
  Button,
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/shared/ui'
import {
  Upload,
  FileArchive,
  FileCode,
  Github,
  CheckCircle2,
  AlertTriangle,
  Trash2,
  ExternalLink,
  Loader2,
  RefreshCw,
  Search,
  Check,
  Calendar,
  Layers,
  ArrowRight,
  ArrowLeft,
  Info
} from 'lucide-react'
import toast from 'react-hot-toast'
import { cn } from '@/shared/lib/utils'
import { DIALOG_CONTENT_CLASS_4XL } from '@/shared/styles'
import type { Event } from '@/shared/types'
import type { BulkImportChallengeItem } from '../types'
import {
  normalizeGitHubBaseUrl,
  parseChallengesFromZip,
  parseChallengesFromJson,
  getDifficultyFromPoints,
} from '../lib/bulk-import-parser'
import { addChallenge, setChallengeActive } from '../lib'

interface BulkImportDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  events: Event[]
  categories: string[]
  currentEventId?: string | null
  onSuccess: () => void
}

export function BulkImportDialog({
  open,
  onOpenChange,
  events,
  categories,
  currentEventId,
  onSuccess,
}: BulkImportDialogProps) {
  const fileInputId = useId()
  // Step: 1 = Config & Upload, 2 = Preview & Edit, 3 = Importing / Complete
  const [step, setStep] = useState<1 | 2 | 3>(1)

  // Configuration
  const [gitHubUrl, setGitHubUrl] = useState('')
  const [selectedEventId, setSelectedEventId] = useState<string | null>(
    currentEventId && currentEventId !== 'all' ? currentEventId : null
  )
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [parsing, setParsing] = useState(false)

  // Parsed Challenges
  const [challenges, setChallenges] = useState<BulkImportChallengeItem[]>([])
  const [searchFilter, setSearchFilter] = useState('')

  // Import Execution
  const [importing, setImporting] = useState(false)
  const [importProgress, setImportProgress] = useState({ current: 0, total: 0, currentTitle: '' })
  const [importResults, setImportResults] = useState<{ success: number; failed: number; errors: string[] }>({
    success: 0,
    failed: 0,
    errors: [],
  })

  const resetAll = () => {
    setStep(1)
    setSelectedFile(null)
    setChallenges([])
    setSearchFilter('')
    setImporting(false)
    setImportProgress({ current: 0, total: 0, currentTitle: '' })
    setImportResults({ success: 0, failed: 0, errors: [] })
  }

  const handleClose = () => {
    if (importing) return
    onOpenChange(false)
    setTimeout(resetAll, 200)
  }

  // Parse Uploaded File
  const handleParse = async () => {
    if (!selectedFile) {
      toast.error('Silakan pilih file (.zip atau .json) terlebih dahulu')
      return
    }

    setParsing(true)
    try {
      const isZip = selectedFile.name.endsWith('.zip')
      const isJson = selectedFile.name.endsWith('.json')

      if (!isZip && !isJson) {
        throw new Error('Format file tidak didukung. Harap upload file .zip atau .json.')
      }

      let parsedItems: BulkImportChallengeItem[] = []

      if (isZip) {
        parsedItems = await parseChallengesFromZip(selectedFile, {
          baseUrl: gitHubUrl,
          eventId: selectedEventId,
          availableCategories: categories,
        })
      } else {
        const text = await selectedFile.text()
        parsedItems = parseChallengesFromJson(text, {
          baseUrl: gitHubUrl,
          eventId: selectedEventId,
          availableCategories: categories,
        })
      }

      if (parsedItems.length === 0) {
        toast.error('Tidak ditemukan tantangan yang valid di dalam file.')
        setParsing(false)
        return
      }

      setChallenges(parsedItems)
      setStep(2)
      toast.success(`Berhasil mengekstrak ${parsedItems.length} tantangan!`)
    } catch (err: any) {
      console.error('Error parsing import file:', err)
      toast.error(err.message || 'Gagal memproses file tantangan.')
    } finally {
      setParsing(false)
    }
  }

  // Challenge item updater
  const updateChallenge = (index: number, field: keyof BulkImportChallengeItem, value: any) => {
    setChallenges((prev) => {
      const next = [...prev]
      const item = { ...next[index], [field]: value }
      if (field === 'points') {
        const pts = Number(value) || 0
        item.difficulty = getDifficultyFromPoints(pts)
      }
      if (field === 'flag') {
        item.hasFlag = Boolean(value && !String(value).startsWith('FLAG{TODO_'))
      }
      next[index] = item
      return next
    })
  }

  const removeChallenge = (index: number) => {
    setChallenges((prev) => prev.filter((_, i) => i !== index))
  }

  // Execute Import
  const handleExecuteImport = async () => {
    if (challenges.length === 0) return

    setStep(3)
    setImporting(true)
    let successCount = 0
    let failedCount = 0
    const errors: string[] = []

    setImportProgress({ current: 0, total: challenges.length, currentTitle: '' })

    for (let i = 0; i < challenges.length; i++) {
      const ch = challenges[i]
      setImportProgress({
        current: i + 1,
        total: challenges.length,
        currentTitle: ch.title,
      })

      try {
        const newId = await addChallenge({
          title: ch.title,
          description: ch.description,
          category: ch.category,
          points: ch.points,
          max_points: ch.points,
          flag: ch.flag,
          difficulty: ch.difficulty,
          attachments: ch.attachments,
          is_dynamic: false,
          is_maintenance: false,
          min_points: 0,
          decay_per_solve: 0,
          event_id: selectedEventId,
          flag_placeholder: !ch.hasFlag,
          services: [],
        })

        if (newId && !ch.is_active) {
          await setChallengeActive(newId, false)
        }
        successCount++
      } catch (err: any) {
        console.error(`Failed to import ${ch.title}:`, err)
        failedCount++
        errors.push(`${ch.title}: ${err.message || 'Unknown error'}`)
      }
    }

    setImporting(false)
    setImportResults({
      success: successCount,
      failed: failedCount,
      errors,
    })

    if (successCount > 0) {
      toast.success(`Berhasil mengimpor ${successCount} tantangan!`)
      onSuccess()
    }
    if (failedCount > 0) {
      toast.error(`${failedCount} tantangan gagal diimpor. Periksa log.`)
    }
  }

  const normalizedRawUrl = normalizeGitHubBaseUrl(gitHubUrl)

  const filteredChallenges = challenges.filter(
    (c) =>
      c.title.toLowerCase().includes(searchFilter.toLowerCase()) ||
      c.category.toLowerCase().includes(searchFilter.toLowerCase())
  )

  const totalAttachments = challenges.reduce((acc, c) => acc + (c.attachments?.length || 0), 0)
  const missingFlagCount = challenges.filter((c) => !c.hasFlag).length
  const missingDescCount = challenges.filter((c) => !c.description || c.description.trim() === '' || c.description.startsWith('Tantangan ')).length

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className={cn(DIALOG_CONTENT_CLASS_4XL, 'flex flex-col h-[90vh] max-h-[90vh] max-w-4xl p-0 overflow-hidden')}>
        {/* Header - Fixed */}
        <DialogHeader className="shrink-0 p-5 md:p-6 pb-4 border-b border-gray-200/50 dark:border-gray-800/50 bg-gradient-to-r from-emerald-500/10 via-amber-500/5 to-transparent">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-500">
                <Upload className="w-5 h-5" />
              </div>
              <div>
                <DialogTitle className="text-lg font-bold text-gray-900 dark:text-gray-100 flex items-center gap-2">
                  Bulk Import Challenges
                  <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-500 font-medium">
                    Batch
                  </span>
                </DialogTitle>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                  Upload banyak tantangan sekaligus dari file ZIP / JSON dengan tautan lampiran GitHub.
                </p>
              </div>
            </div>

            {/* Stepper Indicators */}
            <div className="hidden sm:flex items-center gap-2">
              <span
                className={cn(
                  'w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold transition-all',
                  step === 1
                    ? 'bg-emerald-500 text-white shadow-md shadow-emerald-500/20'
                    : 'bg-emerald-500/20 text-emerald-600 dark:text-emerald-400'
                )}
              >
                1
              </span>
              <div className="w-4 h-0.5 bg-gray-200 dark:bg-gray-800" />
              <span
                className={cn(
                  'w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold transition-all',
                  step === 2
                    ? 'bg-emerald-500 text-white shadow-md shadow-emerald-500/20'
                    : step > 2
                    ? 'bg-emerald-500/20 text-emerald-600 dark:text-emerald-400'
                    : 'bg-gray-200 dark:bg-gray-800 text-gray-400'
                )}
              >
                2
              </span>
              <div className="w-4 h-0.5 bg-gray-200 dark:bg-gray-800" />
              <span
                className={cn(
                  'w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold transition-all',
                  step === 3
                    ? 'bg-emerald-500 text-white shadow-md shadow-emerald-500/20'
                    : 'bg-gray-200 dark:bg-gray-800 text-gray-400'
                )}
              >
                3
              </span>
            </div>
          </div>
        </DialogHeader>

        {/* Content Area - Scrollable */}
        <div className="flex-1 overflow-y-auto p-5 md:p-6 min-h-0">
          {/* STEP 1: Upload & Config */}
          {step === 1 && (
            <div className="space-y-6">
              {/* GitHub Repo URL Input */}
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300 flex items-center gap-2">
                  <Github className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                  Base URL Repository GitHub (Untuk Lampiran)
                </label>
                <div className="relative">
                  <input
                    type="url"
                    value={gitHubUrl}
                    onChange={(e) => setGitHubUrl(e.target.value)}
                    placeholder="https://github.com/username/repo/tree/main/ITFEST"
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-gray-200 dark:border-gray-800 bg-white/50 dark:bg-black/20 focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
                  />
                </div>
                {normalizedRawUrl ? (
                  <p className="text-[11px] text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5 break-all">
                    <Check className="w-3.5 h-3.5 shrink-0" />
                    <span>Format Raw Otomatis: <code>{normalizedRawUrl}</code></span>
                  </p>
                ) : (
                  <p className="text-[11px] text-gray-500 dark:text-gray-400">
                    Sistem otomatis mengonversi ke link <code>raw.githubusercontent.com</code> untuk unduhan langsung tanpa membebani database platform.
                  </p>
                )}
              </div>

              {/* Target Event Selector */}
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300 flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-amber-500" />
                  Target Event (Opsional)
                </label>
                <select
                  value={selectedEventId ?? 'main'}
                  onChange={(e) => setSelectedEventId(e.target.value === 'main' ? null : e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
                >
                  <option value="main">Tantangan Utama Platform (Global / Non-Event)</option>
                  {events.map((ev) => (
                    <option key={ev.id} value={ev.id}>
                      Event: {ev.name}
                    </option>
                  ))}
                </select>
                <p className="text-[11px] text-gray-500 dark:text-gray-400">
                  Semua tantangan yang diimpor akan langsung dimasukkan ke event yang dipilih.
                </p>
              </div>

              {/* File Dropzone / Picker */}
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300 flex items-center gap-2">
                  <FileArchive className="w-4 h-4 text-blue-500" />
                  File Arsip (.ZIP) atau Data (.JSON)
                </label>
                <div
                  onClick={() => document.getElementById(fileInputId)?.click()}
                  className={cn(
                    'border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition-all duration-200',
                    selectedFile
                      ? 'border-emerald-500 bg-emerald-500/5 dark:bg-emerald-500/10'
                      : 'border-gray-200 dark:border-gray-800 hover:border-emerald-500/50 hover:bg-gray-50/50 dark:hover:bg-gray-900/50'
                  )}
                >
                  <input
                    id={fileInputId}
                    type="file"
                    accept=".zip,.json"
                    className="hidden"
                    onChange={(e) => {
                      if (e.target.files && e.target.files[0]) {
                        setSelectedFile(e.target.files[0])
                      }
                    }}
                  />
                  {selectedFile ? (
                    <div className="flex flex-col items-center gap-2">
                      <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center">
                        {selectedFile.name.endsWith('.zip') ? (
                          <FileArchive className="w-6 h-6" />
                        ) : (
                          <FileCode className="w-6 h-6" />
                        )}
                      </div>
                      <span className="font-semibold text-gray-900 dark:text-gray-100 text-sm">
                        {selectedFile.name}
                      </span>
                      <span className="text-xs text-emerald-600 dark:text-emerald-400 font-medium">
                        ✓ {(selectedFile.size / 1024 / 1024).toFixed(2)} MB • Klik untuk mengganti file
                      </span>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center gap-3 text-gray-500 dark:text-gray-400">
                      <div className="w-12 h-12 rounded-2xl bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-400">
                        <Upload className="w-6 h-6" />
                      </div>
                      <div className="text-center">
                        <span className="font-semibold text-sm text-gray-800 dark:text-gray-200 block">
                          Klik atau Drag & Drop file .ZIP atau .JSON ke sini
                        </span>
                        <span className="text-xs text-gray-500 block mt-0.5">
                          Mendukung struktur folder CTF (seperti arsip zip ITFEST atau challenges_summary.json)
                        </span>
                      </div>
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-semibold shadow hover:bg-emerald-700 transition">
                        <Upload className="w-3.5 h-3.5" />
                        Pilih File (.zip / .json)
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* Info Tips */}
              <div className="p-4 rounded-xl bg-blue-500/10 border border-blue-500/20 text-xs text-blue-700 dark:text-blue-300 flex items-start gap-2.5">
                <Info className="w-4 h-4 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <p className="font-semibold">Mekanisme Pintar:</p>
                  <ul className="list-disc list-inside space-y-0.5 opacity-90">
                    <li>Sistem membaca deskripsi langsung dari <code>README.md</code> tiap folder.</li>
                    <li>Tantangan yang belum memiliki flag otomatis diset sebagai Draft (non-aktif) dengan flag placeholder agar aman.</li>
                    <li>Tingkat kesulitan (difficulty) otomatis dihitung berdasarkan poin tantangan.</li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: Interactive Preview & Edit Table */}
          {step === 2 && (
            <div className="space-y-4">
              {/* Summary Stats & Search */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-3 py-1 rounded-lg bg-gray-100 dark:bg-gray-800 text-xs font-semibold text-gray-700 dark:text-gray-300">
                    Total: {challenges.length} Tantangan
                  </span>
                  <span className="px-3 py-1 rounded-lg bg-emerald-500/10 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                    Siap (Ada Flag): {challenges.length - missingFlagCount}
                  </span>
                  {missingFlagCount > 0 && (
                    <span className="px-3 py-1 rounded-lg bg-amber-500/10 text-xs font-semibold text-amber-600 dark:text-amber-400 flex items-center gap-1">
                      <AlertTriangle className="w-3 h-3" />
                      Draft (Flag Placeholder): {missingFlagCount}
                    </span>
                  )}
                  <span className="px-3 py-1 rounded-lg bg-blue-500/10 text-xs font-semibold text-blue-600 dark:text-blue-400">
                    {totalAttachments} Lampiran
                  </span>
                  <span className="px-3 py-1 rounded-lg bg-purple-500/10 text-xs font-semibold text-purple-600 dark:text-purple-400">
                    Deskripsi Siap: {challenges.length - missingDescCount}/{challenges.length}
                  </span>
                </div>

                <div className="relative w-full sm:w-64">
                  <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    value={searchFilter}
                    onChange={(e) => setSearchFilter(e.target.value)}
                    placeholder="Cari judul/kategori..."
                    className="w-full pl-9 pr-3.5 py-1.5 text-xs rounded-xl border border-gray-200 dark:border-gray-800 bg-white/50 dark:bg-black/20 focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
                  />
                </div>
              </div>

              {/* Table */}
              <div className="border border-gray-200 dark:border-gray-800 rounded-xl overflow-hidden">
                <div className="overflow-x-auto max-h-[50vh]">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-gray-50/80 dark:bg-gray-900/80 border-b border-gray-200 dark:border-gray-800 sticky top-0 z-10 backdrop-blur-md">
                      <tr>
                        <th className="p-3 font-semibold text-gray-600 dark:text-gray-300">Judul</th>
                        <th className="p-3 font-semibold text-gray-600 dark:text-gray-300 min-w-[200px]">Deskripsi</th>
                        <th className="p-3 font-semibold text-gray-600 dark:text-gray-300">Kategori</th>
                        <th className="p-3 font-semibold text-gray-600 dark:text-gray-300">Poin & Diff</th>
                        <th className="p-3 font-semibold text-gray-600 dark:text-gray-300">Flag</th>
                        <th className="p-3 font-semibold text-gray-600 dark:text-gray-300">Files</th>
                        <th className="p-3 font-semibold text-gray-600 dark:text-gray-300 text-center">Status</th>
                        <th className="p-3 font-semibold text-gray-600 dark:text-gray-300 text-center">Aksi</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 dark:divide-gray-800/60">
                      {filteredChallenges.map((item) => {
                        const originalIndex = challenges.indexOf(item)
                        return (
                          <tr key={originalIndex} className="hover:bg-gray-50/50 dark:hover:bg-gray-800/30">
                            {/* Title */}
                            <td className="p-3 font-medium text-gray-900 dark:text-gray-100 max-w-[160px]">
                              <input
                                type="text"
                                value={item.title}
                                onChange={(e) => updateChallenge(originalIndex, 'title', e.target.value)}
                                className="w-full px-2 py-1 text-xs rounded border border-transparent hover:border-gray-300 focus:border-emerald-500 bg-transparent font-semibold"
                              />
                            </td>

                            {/* Description */}
                            <td className="p-3 min-w-[200px] max-w-[280px]">
                              <textarea
                                rows={2}
                                value={item.description}
                                onChange={(e) => updateChallenge(originalIndex, 'description', e.target.value)}
                                className="w-full px-2 py-1 text-xs rounded border border-gray-200 dark:border-gray-800 bg-transparent resize-y text-gray-700 dark:text-gray-300 focus:border-emerald-500 focus:bg-white dark:focus:bg-gray-900 leading-relaxed font-sans"
                                placeholder="Deskripsi tantangan..."
                              />
                            </td>

                            {/* Category */}
                            <td className="p-3">
                              <select
                                value={item.category}
                                onChange={(e) => updateChallenge(originalIndex, 'category', e.target.value)}
                                className="px-2 py-1 text-xs rounded border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-200"
                              >
                                {categories.map((cat) => (
                                  <option key={cat} value={cat}>
                                    {cat}
                                  </option>
                                ))}
                                {!categories.includes(item.category) && (
                                  <option value={item.category}>{item.category}</option>
                                )}
                              </select>
                            </td>

                            {/* Points & Diff */}
                            <td className="p-3">
                              <div className="flex items-center gap-1.5">
                                <input
                                  type="number"
                                  value={item.points}
                                  onChange={(e) => updateChallenge(originalIndex, 'points', e.target.value)}
                                  className="w-16 px-2 py-1 text-xs rounded border border-gray-200 dark:border-gray-800 bg-transparent font-mono"
                                />
                                <span className="text-[10px] px-1.5 py-0.5 rounded bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 font-semibold">
                                  {item.difficulty}
                                </span>
                              </div>
                            </td>

                            {/* Flag */}
                            <td className="p-3">
                              <div className="flex items-center gap-1.5 min-w-[200px]">
                                {!item.hasFlag && (
                                  <span title="Flag belum ada, menggunakan placeholder">
                                    <AlertTriangle className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                                  </span>
                                )}
                                <input
                                  type="text"
                                  value={item.flag}
                                  onChange={(e) => updateChallenge(originalIndex, 'flag', e.target.value)}
                                  className={cn(
                                    'w-full px-2 py-1 text-xs rounded border font-mono',
                                    item.hasFlag
                                      ? 'border-gray-200 dark:border-gray-800 bg-transparent'
                                      : 'border-amber-500/40 bg-amber-500/5 text-amber-700 dark:text-amber-400'
                                  )}
                                />
                              </div>
                            </td>

                            {/* Attachments */}
                            <td className="p-3">
                              {item.attachments.length > 0 ? (
                                <div className="flex flex-col gap-1 max-w-[140px]">
                                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400 font-medium inline-block truncate" title={item.attachments.map(a => a.name).join(', ')}>
                                    {item.attachments.length} file: {item.attachments[0].name}
                                  </span>
                                </div>
                              ) : (
                                <span className="text-gray-400 text-[11px]">-</span>
                              )}
                            </td>

                            {/* Status */}
                            <td className="p-3 text-center">
                              <button
                                type="button"
                                onClick={() => updateChallenge(originalIndex, 'is_active', !item.is_active)}
                                className={cn(
                                  'px-2 py-0.5 rounded text-[10px] font-semibold transition-all',
                                  item.is_active
                                    ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/20'
                                    : 'bg-gray-200 dark:bg-gray-800 text-gray-500 hover:bg-gray-300'
                                )}
                              >
                                {item.is_active ? 'Aktif' : 'Draft'}
                              </button>
                            </td>

                            {/* Delete row */}
                            <td className="p-3 text-center">
                              <button
                                type="button"
                                onClick={() => removeChallenge(originalIndex)}
                                className="p-1 rounded text-red-500 hover:bg-red-500/10 transition-colors"
                                title="Hapus dari daftar import"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </td>
                          </tr>
                        )
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: Progress & Complete */}
          {step === 3 && (
            <div className="py-8 px-4 flex flex-col items-center text-center space-y-6">
              {importing ? (
                <div className="space-y-4 w-full max-w-md">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center mx-auto animate-pulse">
                    <Loader2 className="w-8 h-8 animate-spin" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-gray-900 dark:text-gray-100">
                      Mengimpor Tantangan...
                    </h3>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                      {importProgress.current} dari {importProgress.total}:{' '}
                      <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                        {importProgress.currentTitle}
                      </span>
                    </p>
                  </div>
                  {/* Progress Bar */}
                  <div className="w-full bg-gray-200 dark:bg-gray-800 h-2.5 rounded-full overflow-hidden">
                    <div
                      className="bg-emerald-500 h-full transition-all duration-300"
                      style={{
                        width: `${(importProgress.current / (importProgress.total || 1)) * 100}%`,
                      }}
                    />
                  </div>
                </div>
              ) : (
                <div className="space-y-4 w-full max-w-md">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100">
                      Proses Impor Selesai!
                    </h3>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                      {importResults.success} tantangan berhasil diunggah ke platform.
                    </p>
                  </div>

                  {importResults.failed > 0 && (
                    <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-xs text-red-600 dark:text-red-400 text-left space-y-1">
                      <p className="font-semibold">{importResults.failed} Gagal diimpor:</p>
                      <ul className="list-disc list-inside space-y-0.5 max-h-32 overflow-y-auto">
                        {importResults.errors.map((e, idx) => (
                          <li key={idx} className="truncate">{e}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer Actions - Fixed at Bottom */}
        <DialogFooter className="shrink-0 p-4 border-t border-gray-200/50 dark:border-gray-800/50 bg-gray-50/80 dark:bg-gray-900/80 backdrop-blur-md flex items-center justify-between">
          {step === 1 && (
            <div className="flex items-center justify-between w-full">
              <Button type="button" variant="outline" size="sm" onClick={handleClose}>
                Batal
              </Button>
              <Button
                type="button"
                size="sm"
                onClick={() => {
                  if (!selectedFile) {
                    document.getElementById(fileInputId)?.click()
                    toast('Silakan pilih file (.zip atau .json) tantangan terlebih dahulu.', { icon: '📁' })
                    return
                  }
                  handleParse()
                }}
                disabled={parsing}
                className={cn(
                  'rounded-xl flex items-center gap-1.5 transition-all text-white font-medium',
                  selectedFile
                    ? 'bg-emerald-600 hover:bg-emerald-700 shadow-md shadow-emerald-600/30 ring-2 ring-emerald-500/20'
                    : 'bg-emerald-600/70 hover:bg-emerald-600'
                )}
              >
                {parsing ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Mengekstrak Data...
                  </>
                ) : (
                  <>
                    {selectedFile ? 'Proses & Preview' : 'Pilih File untuk Preview'}
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </Button>
            </div>
          )}

          {step === 2 && (
            <div className="flex items-center justify-between w-full">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setStep(1)}
                className="flex items-center gap-1.5"
              >
                <ArrowLeft className="w-4 h-4" />
                Kembali
              </Button>
              <Button
                type="button"
                size="sm"
                onClick={handleExecuteImport}
                disabled={challenges.length === 0}
                className="bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl flex items-center gap-1.5"
              >
                <Upload className="w-4 h-4" />
                Import Semua ({challenges.length} Tantangan)
              </Button>
            </div>
          )}

          {step === 3 && (
            <div className="flex items-center justify-end w-full">
              <Button
                type="button"
                size="sm"
                disabled={importing}
                onClick={handleClose}
                className="bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl"
              >
                Selesai & Tutup
              </Button>
            </div>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
