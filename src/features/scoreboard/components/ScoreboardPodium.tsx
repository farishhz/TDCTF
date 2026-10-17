'use client'

import React from 'react'
import Link from 'next/link'
import { Crown, Trophy, Medal, Sparkles, TrendingUp } from 'lucide-react'
import type { LeaderboardEntry } from '@/shared/types'
import { ImageWithFallback } from '@/shared/components'

interface ScoreboardPodiumProps {
  topEntries: LeaderboardEntry[]
  recentSolvesMap?: Map<string, number>
  firstBloodMode?: boolean
}

export default function ScoreboardPodium({
  topEntries,
  recentSolvesMap,
  firstBloodMode = false,
}: ScoreboardPodiumProps) {
  if (!topEntries || topEntries.length === 0) return null

  const first = topEntries[0]
  const second = topEntries[1]
  const third = topEntries[2]

  return (
    <div className="relative mb-8 w-full select-none">
      {/* Ambient Celestial Glow */}
      <div className="absolute inset-x-0 -top-12 h-32 bg-gradient-to-r from-transparent via-amber-500/10 to-transparent blur-3xl pointer-events-none" />

      {/* Header Title with Sri Rama Cameo */}
      <div className="relative flex items-center justify-between mb-5 px-1">
        <div className="flex items-center gap-3">
          {/* Persona Style Sri Rama Avatar Cameo */}
          <div
            className="relative w-11 h-11 sm:w-12 sm:h-12 shrink-0 rounded-lg overflow-hidden border-2 border-[#e7a83e] bg-[#120a05] shadow-[0_0_14px_rgba(231,168,62,0.35)]"
            style={{ clipPath: 'polygon(0 0, 100% 0, 88% 100%, 0 100%)' }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/dialogchar/rama_impressed.webp"
              alt="Sri Rama"
              className="w-full h-full object-cover object-top filter contrast-[1.1]"
            />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-black uppercase tracking-[0.25em] text-amber-400">
                Panggung Kehormatan
              </span>
              <Sparkles size={12} className="text-amber-400" />
            </div>
            <h2 className="text-lg sm:text-xl font-black text-neutral-100 tracking-tight leading-tight">
              Hall of Champions
            </h2>
          </div>
        </div>

        <div className="hidden sm:flex items-center gap-1.5 px-3 py-1 rounded border border-[#d8a856]/25 bg-[#120a05]/80 text-[11px] font-bold text-amber-300">
          <Trophy size={13} className="text-amber-400" />
          <span>Top Contenders</span>
        </div>
      </div>

      {/* Podium Grid (Olympic order on md+: [Rank 2, Rank 1, Rank 3], on mobile: [Rank 1, Rank 2, Rank 3]) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
        {/* ================= SECOND PLACE (SILVER) ================= */}
        {second ? (
          <div className="order-2 md:order-1 flex flex-col">
            <PodiumCard
              rank={2}
              entry={second}
              recentSolves={recentSolvesMap?.get(second.username)}
              firstBloodMode={firstBloodMode}
            />
          </div>
        ) : (
          <div className="order-2 md:order-1 hidden md:block" />
        )}

        {/* ================= FIRST PLACE (GOLD - CENTER HERO) ================= */}
        {first && (
          <div className="order-1 md:order-2 flex flex-col md:-translate-y-3">
            <PodiumCard
              rank={1}
              entry={first}
              recentSolves={recentSolvesMap?.get(first.username)}
              firstBloodMode={firstBloodMode}
              isHero
            />
          </div>
        )}

        {/* ================= THIRD PLACE (BRONZE) ================= */}
        {third ? (
          <div className="order-3 md:order-3 flex flex-col">
            <PodiumCard
              rank={3}
              entry={third}
              recentSolves={recentSolvesMap?.get(third.username)}
              firstBloodMode={firstBloodMode}
            />
          </div>
        ) : (
          <div className="order-3 md:order-3 hidden md:block" />
        )}
      </div>
    </div>
  )
}

interface PodiumCardProps {
  rank: 1 | 2 | 3
  entry: LeaderboardEntry
  recentSolves?: number
  firstBloodMode: boolean
  isHero?: boolean
}

function PodiumCard({
  rank,
  entry,
  recentSolves,
  firstBloodMode,
  isHero = false,
}: PodiumCardProps) {
  const isGold = rank === 1
  const isSilver = rank === 2

  const rankConfig = isGold
    ? {
      label: 'CHAMPION',
      ribbonClass:
        'bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 text-black shadow-[0_0_12px_rgba(251,191,36,0.6)]',
      borderClass:
        'border-amber-400/60 shadow-[0_16px_36px_rgba(0,0,0,0.85),0_0_28px_rgba(245,158,11,0.2),inset_0_1px_2px_rgba(255,255,255,0.25)]',
      accentGlow: 'from-amber-500/20 via-amber-600/10 to-transparent',
      avatarRing: 'ring-4 ring-amber-400/80 shadow-[0_0_16px_rgba(245,158,11,0.4)]',
      textColor: 'text-amber-200',
      badgeBg: 'bg-amber-400 text-black',
      Icon: Crown,
    }
    : isSilver
      ? {
        label: 'RUNNER UP',
        ribbonClass:
          'bg-gradient-to-r from-slate-300 via-gray-200 to-slate-400 text-black shadow-[0_0_12px_rgba(203,213,225,0.5)]',
        borderClass:
          'border-slate-300/40 shadow-[0_12px_32px_rgba(0,0,0,0.8),0_0_20px_rgba(203,213,225,0.15),inset_0_1px_2px_rgba(255,255,255,0.2)]',
        accentGlow: 'from-slate-400/15 via-slate-600/10 to-transparent',
        avatarRing: 'ring-4 ring-slate-300/70 shadow-[0_0_14px_rgba(203,213,225,0.3)]',
        textColor: 'text-slate-200',
        badgeBg: 'bg-slate-300 text-black',
        Icon: Medal,
      }
      : {
        label: 'TITAN',
        ribbonClass:
          'bg-gradient-to-r from-amber-700 via-amber-600 to-orange-700 text-white shadow-[0_0_12px_rgba(180,83,9,0.5)]',
        borderClass:
          'border-amber-700/50 shadow-[0_12px_32px_rgba(0,0,0,0.8),0_0_20px_rgba(180,83,9,0.15),inset_0_1px_2px_rgba(255,255,255,0.15)]',
        accentGlow: 'from-orange-700/15 via-amber-800/10 to-transparent',
        avatarRing: 'ring-4 ring-amber-700/70 shadow-[0_0_14px_rgba(180,83,9,0.3)]',
        textColor: 'text-amber-400',
        badgeBg: 'bg-amber-700 text-white',
        Icon: Trophy,
      }

  const { Icon } = rankConfig

  return (
    <div
      className={`relative w-full rounded-2xl border ${rankConfig.borderClass} bg-gradient-to-b from-[#18110b] via-[#100b07] to-[#080503] p-5 backdrop-blur-xl overflow-hidden transition-all duration-300 hover:scale-[1.02] group`}
    >
      {/* Sacred Pinaka Wheel Watermark */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/assets/wheel-emblem-Ck8lZNVB.webp"
        alt=""
        className="absolute -right-8 -bottom-8 w-36 h-36 object-contain opacity-[0.05] group-hover:opacity-[0.14] group-hover:rotate-45 transition-all duration-700 pointer-events-none select-none filter invert"
      />

      {/* Top Ambient Glow Gradient */}
      <div
        className={`absolute inset-x-0 top-0 h-28 bg-gradient-to-b ${rankConfig.accentGlow} pointer-events-none`}
      />

      {/* Persona Angled Ribbon Tag */}
      <div className="absolute top-3 left-3 z-10">
        <div
          className={`flex items-center gap-1.5 px-3 py-1 rounded-[3px] font-black text-[10px] tracking-widest [transform:skewX(-12deg)] ${rankConfig.ribbonClass}`}
        >
          <Icon size={12} className="[transform:skewX(12deg)]" />
          <span className="[transform:skewX(12deg)]">{rankConfig.label} #{rank}</span>
        </div>
      </div>

      <div className="relative z-10 flex flex-col items-center text-center pt-7">
        {/* User Avatar with Gilded Aura */}
        <div className="relative mb-3.5">
          <div className={`relative w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden ${rankConfig.avatarRing} bg-[#060402]`}>
            <ImageWithFallback
              src={entry.picture}
              size={96}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Rank Number Circle Badge */}
          <div
            className={`absolute -bottom-1.5 -right-1.5 w-8 h-8 rounded-full flex items-center justify-center font-black text-sm shadow-lg ${rankConfig.badgeBg}`}
          >
            {rank}
          </div>
        </div>

        {/* Username */}
        <Link
          href={`/user/${encodeURIComponent(entry.username)}`}
          className="text-base sm:text-lg font-black text-neutral-100 hover:text-amber-300 transition-colors truncate max-w-[200px] drop-shadow-sm mb-1"
          title={entry.username}
        >
          {entry.username}
        </Link>

        {/* Tags */}
        {entry.tags && entry.tags.length > 0 && (
          <div className="flex flex-wrap justify-center gap-1 mb-3">
            {entry.tags.slice(0, 2).map((tag) => (
              <span
                key={tag}
                className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-300 border border-amber-500/20 font-mono"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* Score & Solves Section */}
        <div className="w-full mt-2 pt-3 border-t border-[#d8a856]/20 flex items-center justify-around">
          <div>
            <div className="text-[10px] font-bold uppercase tracking-wider text-neutral-400">
              {firstBloodMode ? 'First Blood' : 'Points'}
            </div>
            <div className={`text-xl sm:text-2xl font-black tracking-tight ${rankConfig.textColor}`}>
              {entry.score.toLocaleString()}
            </div>
          </div>

          {typeof recentSolves === 'number' && recentSolves > 0 && (
            <div className="flex flex-col items-center">
              <div className="text-[10px] font-bold uppercase tracking-wider text-neutral-400">
                Pace
              </div>
              <div className="flex items-center gap-1 text-sm font-bold text-emerald-400">
                <TrendingUp size={13} />
                <span>+{recentSolves}</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
