'use client'

import React, { useState } from 'react'
import {
  Flame,
  Volume2,
  VolumeX,
  Play,
  RotateCcw,
  ChevronDown,
  ChevronUp,
  Sliders,
  CheckCircle2,
  Swords,
  ShieldAlert,
  Lightbulb,
  Megaphone,
  Flag,
  Server,
  Layers,
} from 'lucide-react'
import { Button } from '@/shared/ui'
import {
  triggerTestSolveNotification,
  triggerTestGeneralNotification,
} from '@/widgets/notifications'

const PRESET_SOLVES = [
  {
    label: '🩸 First Blood - Kernel Exploit',
    username: 'ZeroDayHunter',
    challenge: 'Kernel Memory Corruption',
    points: 500,
    teamName: 'BloodHounds',
    isFirstBlood: true,
  },
  {
    label: '⚔️ Normal Solve - Web SQLi',
    username: 'CyberPhantom',
    challenge: 'SQL Injection Master',
    points: 250,
    teamName: 'GhostSec',
    isFirstBlood: false,
  },
  {
    label: '🩸 First Blood - VM Reversing',
    username: 'BinarySorcerer',
    challenge: 'Custom VM Bytecode Reverse',
    points: 450,
    teamName: 'ByteMasters',
    isFirstBlood: true,
  },
  {
    label: '⚔️ Normal Solve - ECC Crypto',
    username: 'CryptoNinja',
    challenge: 'Broken ECDSA Nonce',
    points: 300,
    teamName: 'CipherCracker',
    isFirstBlood: false,
  },
]

const PRESET_BROADCASTS = [
  {
    label: '💡 Hint - Elliptic Curve',
    title: 'Crypto - Broken Nonce',
    message: 'Perhatikan reuse parameter k pada signature blok transaksi ke-3.',
    level: 'hint' as const,
  },
  {
    label: '📢 Info - Jadwal Break',
    title: 'Jadwal Sholat & Istirahat',
    message: 'Kompetisi tetap aktif, panitia siap membantu di helpdesk Discord.',
    level: 'info' as const,
  },
  {
    label: '🚩 Challenge - VulnShop v2',
    title: 'Web - VulnShop v2 Re-deployed',
    message: 'Port container challenge telah di-refresh dan file attachment diperbarui.',
    level: 'info_challenges' as const,
  },
  {
    label: '🔮 Platform - Maintenance',
    title: 'Server Gateway Hotfix',
    message: 'Peningkatan kapasitas proxy sandbox selama 2 menit tanpa downtime.',
    level: 'info_platform' as const,
  },
  {
    label: '⚠️ Warning - Flag Sharing',
    title: 'Aturan Kompetisi & Fair Play',
    message: 'Dilarang keras melakukan sharing flag, kolusi, atau DoS ke server!',
    level: 'warning' as const,
  },
]

export default function SolveNotificationTester() {
  const [soundEnabled, setSoundEnabled] = useState(true)
  const [showCustomDrawer, setShowCustomDrawer] = useState(false)
  const [activeTab, setActiveTab] = useState<'solve' | 'broadcast'>('broadcast')
  const [toastCount, setToastCount] = useState(0)
  const [lastFiredType, setLastFiredType] = useState<string | null>(null)

  // Custom Solve Data
  const [customUsername, setCustomUsername] = useState('Alex_Root')
  const [customChallenge, setCustomChallenge] = useState('Heap Exploitation 101')
  const [customPoints, setCustomPoints] = useState(350)
  const [customTeam, setCustomTeam] = useState('NullPointer')
  const [customIsFirstBlood, setCustomIsFirstBlood] = useState(true)

  // Custom Broadcast / Frame Data
  const [customLevel, setCustomLevel] = useState<'hint' | 'info' | 'info_challenges' | 'info_platform' | 'warning'>('hint')
  const [customTitle, setCustomTitle] = useState('Petunjuk Challenge Baru Dirilis')
  const [customMessage, setCustomMessage] = useState('Periksa petunjuk tambahan di tab detail challenge untuk petunjuk exploit.')

  // Quick Triggers
  const handleFireQuickFirstBlood = () => {
    triggerTestSolveNotification({
      username: 'BloodSeeker',
      challenge: 'Kernel Memory Corruption',
      points: 500,
      teamName: 'ViperSquad',
      isFirstBlood: true,
      playSound: soundEnabled,
    })
    setToastCount((c) => c + 1)
    setLastFiredType('First Blood')
  }

  const handleFireQuickNormalSolve = () => {
    triggerTestSolveNotification({
      username: 'NetRunner_42',
      challenge: 'Advanced Web Exploitation',
      points: 250,
      teamName: 'ShadowOps',
      isFirstBlood: false,
      playSound: soundEnabled,
    })
    setToastCount((c) => c + 1)
    setLastFiredType('Normal Solve')
  }

  const handleFireBroadcast = (level: 'hint' | 'info' | 'info_challenges' | 'info_platform' | 'warning', title: string, message: string, label: string) => {
    triggerTestGeneralNotification({
      title,
      message,
      level,
      playSound: soundEnabled,
    })
    setToastCount((c) => c + 1)
    setLastFiredType(label)
  }

  const handleFireSolvePreset = (preset: typeof PRESET_SOLVES[0]) => {
    triggerTestSolveNotification({
      username: preset.username,
      challenge: preset.challenge,
      points: preset.points,
      teamName: preset.teamName,
      isFirstBlood: preset.isFirstBlood,
      playSound: soundEnabled,
    })
    setToastCount((c) => c + 1)
    setLastFiredType(preset.isFirstBlood ? 'First Blood' : 'Normal Solve')
  }

  const handleFireBroadcastPreset = (preset: typeof PRESET_BROADCASTS[0]) => {
    triggerTestGeneralNotification({
      title: preset.title,
      message: preset.message,
      level: preset.level,
      playSound: soundEnabled,
    })
    setToastCount((c) => c + 1)
    setLastFiredType(preset.label)
  }

  const handleFireCustomSolve = (e: React.FormEvent) => {
    e.preventDefault()
    triggerTestSolveNotification({
      username: customUsername.trim() || 'AnonymousSolver',
      challenge: customChallenge.trim() || 'Mystery Challenge',
      points: Number(customPoints) || 100,
      teamName: customTeam.trim() || undefined,
      isFirstBlood: customIsFirstBlood,
      playSound: soundEnabled,
    })
    setToastCount((c) => c + 1)
    setLastFiredType(customIsFirstBlood ? 'Custom First Blood' : 'Custom Normal Solve')
  }

  const handleFireCustomBroadcast = (e: React.FormEvent) => {
    e.preventDefault()
    triggerTestGeneralNotification({
      title: customTitle.trim() || 'Notification',
      message: customMessage.trim(),
      level: customLevel,
      playSound: soundEnabled,
    })
    setToastCount((c) => c + 1)
    setLastFiredType(`Custom ${customLevel.toUpperCase()}`)
  }

  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-gray-900/90 via-[#0d121c]/95 to-gray-900/90 backdrop-blur-xl shadow-xl transition-all">
      {/* Background glow */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 h-64 w-64 rounded-full bg-amber-500/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 h-64 w-64 rounded-full bg-blue-500/10 blur-3xl pointer-events-none" />

      {/* Main Bar */}
      <div className="relative z-10 flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
        <div className="flex items-start gap-3.5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-amber-500/30 bg-gradient-to-br from-amber-500/20 via-orange-500/10 to-red-500/20 text-amber-400 shadow-md">
            <Layers className="h-5 w-5 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-black text-white tracking-wide sm:text-base">
                Notification & Announcement Frame Simulator
              </h3>
              <span className="inline-flex items-center gap-1 rounded-full border border-amber-400/30 bg-amber-500/10 px-2 py-0.5 text-[10px] font-bold text-amber-300 font-mono">
                <Volume2 size={11} /> LIVE TOAST & AUDIO
              </span>
            </div>
            <p className="text-xs text-gray-400 mt-0.5">
              Uji coba langsung semua frame fantasi (First Blood, Solve, Hint, Info, Challenge, Platform, & Warning) secara real-time.
            </p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex flex-wrap items-center gap-2 sm:justify-end">
          {/* Sound Toggle */}
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setSoundEnabled(!soundEnabled)}
            className={`h-9 px-3 rounded-xl border text-xs font-semibold transition-all ${
              soundEnabled
                ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500/20'
                : 'border-white/10 bg-white/5 text-gray-400 hover:bg-white/10'
            }`}
            title={soundEnabled ? 'Suara aktif (klik untuk mute)' : 'Suara dimatikan (klik untuk aktifkan)'}
          >
            {soundEnabled ? (
              <span className="flex items-center gap-1.5">
                <Volume2 size={14} className="text-emerald-400" />
                <span>Audio On</span>
              </span>
            ) : (
              <span className="flex items-center gap-1.5">
                <VolumeX size={14} />
                <span>Audio Muted</span>
              </span>
            )}
          </Button>

          {/* Quick Buttons for Main Frames */}
          <Button
            type="button"
            onClick={() => handleFireBroadcast('hint', 'Crypto - Elliptic Curve', 'Perhatikan generator point G dan padding bit.', 'Hint')}
            className="h-9 px-3 rounded-xl border border-amber-500/40 bg-gradient-to-r from-amber-600 to-yellow-600 hover:from-amber-500 hover:to-yellow-500 text-white font-bold text-xs shadow-lg shadow-amber-600/20 flex items-center gap-1.5 active:scale-95 transition-all"
          >
            <Lightbulb size={13} />
            <span>Test Hint</span>
          </Button>

          <Button
            type="button"
            onClick={handleFireQuickFirstBlood}
            className="h-9 px-3 rounded-xl border border-red-500/40 bg-gradient-to-r from-red-600 via-rose-600 to-amber-600 hover:from-red-500 hover:to-rose-500 text-white font-bold text-xs shadow-lg shadow-red-600/30 flex items-center gap-1.5 active:scale-95 transition-all"
          >
            <Flame size={13} className="text-amber-300" />
            <span>Test First Blood</span>
          </Button>

          <Button
            type="button"
            onClick={handleFireQuickNormalSolve}
            className="h-9 px-3 rounded-xl border border-emerald-500/40 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-xs shadow-lg shadow-emerald-600/20 flex items-center gap-1.5 active:scale-95 transition-all"
          >
            <Swords size={13} />
            <span>Test Solve</span>
          </Button>

          {/* Expand Drawer Button */}
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setShowCustomDrawer(!showCustomDrawer)}
            className="h-9 px-3 rounded-xl border-white/10 bg-white/5 hover:bg-white/10 text-gray-300 text-xs font-semibold flex items-center gap-1.5"
            title="Kustomisasi parameter simulasi"
          >
            <Sliders size={13} />
            <span>All Frames</span>
            {showCustomDrawer ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
          </Button>
        </div>
      </div>

      {/* Preset Quick Badges */}
      <div className="relative z-10 border-t border-white/5 bg-black/20 px-4 py-2.5 sm:px-5 flex flex-wrap items-center gap-2 text-xs">
        <span className="text-[11px] font-semibold text-gray-400 mr-1">Quick Presets:</span>

        {/* Solve Presets */}
        {PRESET_SOLVES.map((preset, idx) => (
          <button
            key={`solve-${idx}`}
            type="button"
            onClick={() => handleFireSolvePreset(preset)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] font-semibold text-gray-300 hover:border-white/20 hover:bg-white/10 hover:text-white transition-all active:scale-95"
          >
            <Play size={10} className="text-amber-400" />
            <span>{preset.label}</span>
          </button>
        ))}

        {/* Broadcast Presets */}
        {PRESET_BROADCASTS.map((preset, idx) => (
          <button
            key={`broadcast-${idx}`}
            type="button"
            onClick={() => handleFireBroadcastPreset(preset)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] font-semibold text-gray-300 hover:border-white/20 hover:bg-white/10 hover:text-white transition-all active:scale-95"
          >
            <Play size={10} className="text-blue-400" />
            <span>{preset.label}</span>
          </button>
        ))}

        {toastCount > 0 && (
          <span className="ml-auto inline-flex items-center gap-1 text-[11px] text-emerald-400 font-semibold">
            <CheckCircle2 size={12} />
            <span>{toastCount} toast terkirim ({lastFiredType})</span>
          </span>
        )}
      </div>

      {/* Custom Drawer (Collapsible) */}
      {showCustomDrawer && (
        <div className="relative z-10 border-t border-white/10 bg-black/30 p-4 sm:p-5 animate-in fade-in duration-200">
          {/* Tab Switch */}
          <div className="flex items-center gap-2 mb-4 border-b border-white/10 pb-3">
            <button
              type="button"
              onClick={() => setActiveTab('broadcast')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                activeTab === 'broadcast'
                  ? 'bg-gradient-to-r from-amber-600 to-orange-600 text-white shadow-md'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <Megaphone size={13} />
              <span>Broadcast Frames (Hint / Info / Warning)</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('solve')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                activeTab === 'solve'
                  ? 'bg-gradient-to-r from-red-600 to-rose-600 text-white shadow-md'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <Flame size={13} />
              <span>Solve & First Blood Frames</span>
            </button>
          </div>

          {activeTab === 'broadcast' ? (
            <form onSubmit={handleFireCustomBroadcast} className="space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold text-gray-200 uppercase tracking-wider flex items-center gap-1.5">
                  <Sliders size={13} className="text-amber-400" />
                  <span>Custom Broadcast Parameters</span>
                </h4>
                <button
                  type="button"
                  onClick={() => {
                    setCustomLevel('hint')
                    setCustomTitle('Petunjuk Challenge Baru Dirilis')
                    setCustomMessage('Periksa petunjuk tambahan di tab detail challenge.')
                  }}
                  className="text-[11px] text-gray-400 hover:text-gray-200 flex items-center gap-1"
                >
                  <RotateCcw size={11} /> Reset
                </button>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-4">
                {/* Frame Level Selector */}
                <div>
                  <label className="text-[11px] font-semibold text-gray-300 block mb-1">
                    Frame Type
                  </label>
                  <select
                    value={customLevel}
                    onChange={(e) => setCustomLevel(e.target.value as any)}
                    className="w-full h-8 rounded-xl border border-white/10 bg-black/60 px-2.5 text-xs text-white focus:border-amber-500 focus:outline-none"
                  >
                    <option value="hint">💡 Hint (Amber Sun Frame)</option>
                    <option value="info">📢 Info (Citrine Gold Frame)</option>
                    <option value="info_challenges">🚩 Challenges (Sapphire Blue Frame)</option>
                    <option value="info_platform">🔮 Platform (Amethyst Purple Frame)</option>
                    <option value="warning">⚠️ Warning (Crimson Ruby Frame)</option>
                  </select>
                </div>

                {/* Title */}
                <div>
                  <label className="text-[11px] font-semibold text-gray-300 block mb-1">
                    Title / Header
                  </label>
                  <input
                    type="text"
                    value={customTitle}
                    onChange={(e) => setCustomTitle(e.target.value)}
                    placeholder="Judul notifikasi..."
                    className="w-full h-8 rounded-xl border border-white/10 bg-black/40 px-3 text-xs text-white placeholder-gray-500 focus:border-amber-500 focus:outline-none"
                  />
                </div>

                {/* Message */}
                <div className="sm:col-span-2">
                  <label className="text-[11px] font-semibold text-gray-300 block mb-1">
                    Message / Snippet (Maks. 2 baris rapi)
                  </label>
                  <input
                    type="text"
                    value={customMessage}
                    onChange={(e) => setCustomMessage(e.target.value)}
                    placeholder="Tulis pesan atau deskripsi singkat..."
                    className="w-full h-8 rounded-xl border border-white/10 bg-black/40 px-3 text-xs text-white placeholder-gray-500 focus:border-amber-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <Button
                  type="submit"
                  className="h-8 px-4 rounded-xl bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-500 hover:to-orange-500 text-white font-bold text-xs shadow-md shadow-amber-500/20 flex items-center gap-1.5"
                >
                  <Play size={12} />
                  <span>Fire Broadcast Frame Toast</span>
                </Button>
              </div>
            </form>
          ) : (
            <form onSubmit={handleFireCustomSolve} className="space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold text-gray-200 uppercase tracking-wider flex items-center gap-1.5">
                  <Sliders size={13} className="text-red-400" />
                  <span>Custom Solve Parameters</span>
                </h4>
                <button
                  type="button"
                  onClick={() => {
                    setCustomUsername('Alex_Root')
                    setCustomChallenge('Heap Exploitation 101')
                    setCustomPoints(350)
                    setCustomTeam('NullPointer')
                    setCustomIsFirstBlood(true)
                  }}
                  className="text-[11px] text-gray-400 hover:text-gray-200 flex items-center gap-1"
                >
                  <RotateCcw size={11} /> Reset
                </button>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-4">
                {/* Type Switch */}
                <div>
                  <label className="text-[11px] font-semibold text-gray-300 block mb-1">
                    Solve Type
                  </label>
                  <div className="grid grid-cols-2 gap-1.5 rounded-xl border border-white/10 bg-white/5 p-1">
                    <button
                      type="button"
                      onClick={() => setCustomIsFirstBlood(false)}
                      className={`rounded-lg py-1 text-[11px] font-bold transition-all ${
                        !customIsFirstBlood
                          ? 'bg-emerald-600 text-white shadow'
                          : 'text-gray-400 hover:text-white'
                      }`}
                    >
                      Normal
                    </button>
                    <button
                      type="button"
                      onClick={() => setCustomIsFirstBlood(true)}
                      className={`rounded-lg py-1 text-[11px] font-bold transition-all ${
                        customIsFirstBlood
                          ? 'bg-gradient-to-r from-red-600 to-rose-600 text-white shadow'
                          : 'text-gray-400 hover:text-white'
                      }`}
                    >
                      First Blood
                    </button>
                  </div>
                </div>

                {/* Username */}
                <div>
                  <label className="text-[11px] font-semibold text-gray-300 block mb-1">
                    Solver Username
                  </label>
                  <input
                    type="text"
                    value={customUsername}
                    onChange={(e) => setCustomUsername(e.target.value)}
                    placeholder="e.g. ZeroDayHunter"
                    className="w-full h-8 rounded-xl border border-white/10 bg-black/40 px-3 text-xs text-white placeholder-gray-500 focus:border-red-500 focus:outline-none"
                  />
                </div>

                {/* Challenge Name */}
                <div>
                  <label className="text-[11px] font-semibold text-gray-300 block mb-1">
                    Challenge Title
                  </label>
                  <input
                    type="text"
                    value={customChallenge}
                    onChange={(e) => setCustomChallenge(e.target.value)}
                    placeholder="e.g. Kernel Exploit"
                    className="w-full h-8 rounded-xl border border-white/10 bg-black/40 px-3 text-xs text-white placeholder-gray-500 focus:border-red-500 focus:outline-none"
                  />
                </div>

                {/* Points & Team */}
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="text-[11px] font-semibold text-gray-300 block mb-1">
                      Points
                    </label>
                    <input
                      type="number"
                      value={customPoints}
                      onChange={(e) => setCustomPoints(Number(e.target.value))}
                      className="w-full h-8 rounded-xl border border-white/10 bg-black/40 px-3 text-xs text-white placeholder-gray-500 focus:border-red-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-semibold text-gray-300 block mb-1">
                      Team Name
                    </label>
                    <input
                      type="text"
                      value={customTeam}
                      onChange={(e) => setCustomTeam(e.target.value)}
                      placeholder="e.g. BloodHounds"
                      className="w-full h-8 rounded-xl border border-white/10 bg-black/40 px-3 text-xs text-white placeholder-gray-500 focus:border-red-500 focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <Button
                  type="submit"
                  className="h-8 px-4 rounded-xl bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white font-bold text-xs shadow-md shadow-red-500/20 flex items-center gap-1.5"
                >
                  <Play size={12} />
                  <span>Fire Custom Solve Toast</span>
                </Button>
              </div>
            </form>
          )}
        </div>
      )}
    </div>
  )
}

