'use client'

import React, { useState } from 'react'
import {
  Flame,
  Volume2,
  VolumeX,
  Play,
  RotateCcw,
  Sparkles,
  ChevronDown,
  ChevronUp,
  Sliders,
  CheckCircle2,
  Swords,
  ShieldAlert,
} from 'lucide-react'
import { Button } from '@/shared/ui'
import { triggerTestSolveNotification } from '@/widgets/notifications'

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
    label: '🩸 First Blood - VM Deobfuscator',
    username: 'BinarySorcerer',
    challenge: 'Custom VM Bytecode Reverse',
    points: 450,
    teamName: 'ByteMasters',
    isFirstBlood: true,
  },
  {
    label: '🩸 First Blood - Solo Player',
    username: 'LoneWolf',
    challenge: 'Format String Exploitation',
    points: 400,
    teamName: null,
    isFirstBlood: true,
  },
  {
    label: '⚔️ Normal Solve - Elliptic Curve',
    username: 'CryptoNinja',
    challenge: 'Broken ECDSA Nonce',
    points: 300,
    teamName: 'CipherCracker',
    isFirstBlood: false,
  },
]

export default function SolveNotificationTester() {
  const [soundEnabled, setSoundEnabled] = useState(true)
  const [showCustomDrawer, setShowCustomDrawer] = useState(false)
  const [toastCount, setToastCount] = useState(0)
  const [lastFiredType, setLastFiredType] = useState<string | null>(null)

  // Custom Form Data
  const [customUsername, setCustomUsername] = useState('Alex_Root')
  const [customChallenge, setCustomChallenge] = useState('Heap Exploitation 101')
  const [customPoints, setCustomPoints] = useState(350)
  const [customTeam, setCustomTeam] = useState('NullPointer')
  const [customIsFirstBlood, setCustomIsFirstBlood] = useState(true)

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

  const handleFirePreset = (preset: typeof PRESET_SOLVES[0]) => {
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

  const handleFireCustom = (e: React.FormEvent) => {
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

  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-gray-900/90 via-[#0d121c]/95 to-gray-900/90 backdrop-blur-xl shadow-xl transition-all">
      {/* Subtle background glow */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 h-64 w-64 rounded-full bg-red-600/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 h-64 w-64 rounded-full bg-emerald-600/10 blur-3xl pointer-events-none" />

      {/* Main Bar */}
      <div className="relative z-10 flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
        <div className="flex items-start gap-3.5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-red-500/30 bg-gradient-to-br from-red-600/20 via-rose-500/10 to-amber-500/20 text-red-400 shadow-md">
            <Flame className="h-5 w-5 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-black text-white tracking-wide sm:text-base">
                Notification Toast Simulator
              </h3>
              <span className="inline-flex items-center gap-1 rounded-full border border-amber-400/30 bg-amber-500/10 px-2 py-0.5 text-[10px] font-bold text-amber-300 font-mono">
                <Sparkles size={11} /> LIVE TOAST & AUDIO
              </span>
            </div>
            <p className="text-xs text-gray-400 mt-0.5">
              Uji coba tampilan pop-up notifikasi solve biasa dan banner First Blood berhias rubi fantasi secara real-time.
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

          {/* Test Normal Solve Button */}
          <Button
            type="button"
            onClick={handleFireQuickNormalSolve}
            className="h-9 px-3.5 rounded-xl border border-emerald-500/40 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-xs shadow-lg shadow-emerald-600/20 flex items-center gap-1.5 active:scale-95 transition-all"
          >
            <Swords size={14} />
            <span>Test Normal Solve</span>
          </Button>

          {/* Test First Blood Button */}
          <Button
            type="button"
            onClick={handleFireQuickFirstBlood}
            className="h-9 px-3.5 rounded-xl border border-red-500/40 bg-gradient-to-r from-red-600 via-rose-600 to-amber-600 hover:from-red-500 hover:to-rose-500 text-white font-bold text-xs shadow-lg shadow-red-600/30 flex items-center gap-1.5 active:scale-95 transition-all"
          >
            <Flame size={14} className="text-amber-300" />
            <span>Test First Blood</span>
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
            <span>Options</span>
            {showCustomDrawer ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
          </Button>
        </div>
      </div>

      {/* Preset Quick Badges */}
      <div className="relative z-10 border-t border-white/5 bg-black/20 px-4 py-2.5 sm:px-5 flex flex-wrap items-center gap-2 text-xs">
        <span className="text-[11px] font-semibold text-gray-400 mr-1">Quick Presets:</span>
        {PRESET_SOLVES.map((preset, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => handleFirePreset(preset)}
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
          <form onSubmit={handleFireCustom} className="space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold text-gray-200 uppercase tracking-wider flex items-center gap-1.5">
                <Sliders size={13} className="text-blue-400" />
                <span>Custom Toast Parameters</span>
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
                  className="w-full h-8 rounded-xl border border-white/10 bg-black/40 px-3 text-xs text-white placeholder-gray-500 focus:border-blue-500 focus:outline-none"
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
                  className="w-full h-8 rounded-xl border border-white/10 bg-black/40 px-3 text-xs text-white placeholder-gray-500 focus:border-blue-500 focus:outline-none"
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
                    className="w-full h-8 rounded-xl border border-white/10 bg-black/40 px-3 text-xs text-white placeholder-gray-500 focus:border-blue-500 focus:outline-none"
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
                    className="w-full h-8 rounded-xl border border-white/10 bg-black/40 px-3 text-xs text-white placeholder-gray-500 focus:border-blue-500 focus:outline-none"
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <Button
                type="submit"
                className="h-8 px-4 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-xs shadow-md shadow-blue-500/20 flex items-center gap-1.5"
              >
                <Play size={12} />
                <span>Fire Custom Toast</span>
              </Button>
            </div>
          </form>
        </div>
      )}
    </div>
  )
}
