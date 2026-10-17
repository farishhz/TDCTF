'use client'

import React from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import APP from '@/config'
import { cn } from '@/shared/lib/utils'
import { Shield, Zap, Trophy, Flag, ArrowLeft } from 'lucide-react'
import { useArenaTransition } from '@/shared/components/ArenaTransition'

interface AuthPageShellProps {
  children: React.ReactNode
  className?: string
  contentClassName?: string
}

const FEATURE_ITEMS = [
  { icon: Flag, title: 'Real-World CTF Challenges', desc: 'Web, Reverse, Binary, Cryptography, Forensic' },
  { icon: Trophy, title: 'National Leaderboard', desc: 'Ascend the citadel rankings in real-time' },
  { icon: Shield, title: 'Offensive & Defensive', desc: 'Hone cyber tactics through intense scenarios' },
  { icon: Zap, title: 'Live Arena Battles', desc: 'Fast-paced competition by SMKN 8 Jakarta' },
]

export function AuthPageShell({ children, className, contentClassName }: AuthPageShellProps) {
  const { transitionTo } = useArenaTransition()
  return (
    <div
      className={cn(
        'relative min-h-screen w-full overflow-x-hidden bg-[#060402] text-[#efe6d8] flex flex-col',
        className
      )}
    >
      {/* ─── Background Citadel Artwork & Lighting ─── */}
      <div className="fixed inset-0 pointer-events-none z-0">
        {/* Citadel fortress image from public/assets */}
        <img
          src="/assets/wheel-section-bg-C9zinTah.webp"
          alt="Citadel Arena"
          className="w-full h-full object-cover object-top opacity-35"
          style={{
            filter: 'brightness(0.85) contrast(1.2) saturate(1.1)',
          }}
        />
        {/* Ambient fire/gold lighting gradients */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 20% 30%, rgba(216,168,86,0.15) 0%, transparent 60%), radial-gradient(circle at 80% 70%, rgba(255,140,40,0.1) 0%, transparent 60%), linear-gradient(180deg, rgba(6,4,2,0.85) 0%, rgba(6,4,2,0.65) 50%, #060402 100%)',
          }}
        />
        {/* Subtle grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(216,168,86,0.8) 1px, transparent 1px),
              linear-gradient(90deg, rgba(216,168,86,0.8) 1px, transparent 1px)
            `,
            backgroundSize: '48px 48px',
          }}
        />
      </div>

      {/* ─── Top Return Bar ─── */}
      <header className="relative z-20 flex items-center justify-between px-4 py-4 sm:px-8 max-w-7xl w-full mx-auto">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault()
            transitionTo('/')
          }}
          role="button"
          tabIndex={0}
          className="group inline-flex items-center gap-2 rounded-full border border-[#d8a856]/40 bg-black/60 px-3.5 py-1.5 text-xs font-cinzel font-semibold tracking-widest text-[#d8a856] backdrop-blur-md transition-all duration-300 hover:border-[#ffd282] hover:bg-[#d8a856]/20 hover:text-white hover:scale-105 active:scale-95 shadow-[0_2px_12px_rgba(0,0,0,0.6)] cursor-pointer"
        >
          <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
          <span>RETURN TO CITADEL</span>
        </a>

        {/* Top Right: SMKN 8 Crest + TDCTF Brand Logo */}
        <div className="flex items-center gap-3">
          {/* SMKN 8 Crest - clean, unbordered */}
          <div className="flex items-center gap-2">
            <img
              src="/assets/smkn8logo.png"
              alt="SMKN 8 Jakarta"
              className="h-6 w-auto object-contain drop-shadow-[0_0_8px_rgba(216,168,86,0.3)] select-none"
            />
            <span className="font-cinzel text-[10px] tracking-widest text-[#d8a856]/90 font-bold hidden sm:inline">
              SMKN 8 JAKARTA
            </span>
          </div>

          {/* Vertical Divider */}
          <div className="h-4 w-[1px] bg-gradient-to-b from-transparent via-[#d8a856]/50 to-transparent" />

          {/* TDCTF Logo */}
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault()
              transitionTo('/')
            }}
            role="button"
            tabIndex={0}
            className="group flex items-center transition-transform hover:scale-105 active:scale-95 cursor-pointer"
            title="TDCTF - Capture The Flag"
          >
            <img
              src="/assets/tdctf-mark.png"
              alt="TDCTF Logo"
              className="h-7 w-auto object-contain drop-shadow-[0_0_10px_rgba(255,255,255,0.7)] group-hover:drop-shadow-[0_0_18px_rgba(255,210,130,0.9)] transition-all select-none"
            />
          </a>
        </div>
      </header>

      {/* ─── Main Content Layout ─── */}
      <div className="relative z-10 flex flex-1 w-full max-w-7xl mx-auto items-center justify-center p-4 sm:p-6 lg:p-10">
        <div className="flex w-full flex-col lg:flex-row items-center justify-between gap-8 lg:gap-14 my-auto">

          {/* ─── Left Panel: Branding & Lore (Desktop Only) ─── */}
          <div className="hidden lg:flex lg:w-1/2 flex-col justify-center space-y-5 lg:space-y-6 pr-4">
            {/* Emblem / Title */}
            <motion.div
              initial={{ opacity: 0, y: -16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="space-y-3"
            >
              <div className="inline-flex items-center gap-2.5 rounded-full border border-[#d8a856]/40 bg-[#d8a856]/10 px-3.5 py-1 text-xs font-cinzel font-bold tracking-[0.25em] text-[#ffd282] shadow-[0_0_15px_rgba(216,168,86,0.2)]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#ffd282] animate-pulse" />
                CYBER SECURITY ARENA 2026
              </div>

              <div className="relative pt-1">
                <img
                  src="/assets/TDCTFIntro.webp"
                  alt="TDCTF"
                  className="w-full max-w-[250px] xl:max-w-[290px] object-contain drop-shadow-[0_0_30px_rgba(216,168,86,0.4)] select-none"
                />
              </div>

              <p className="text-xs sm:text-sm font-cinzel tracking-wider text-[#d8a856]/80 leading-relaxed max-w-lg">
                Where ancient Pinaka strategy meets high-intensity cybersecurity warfare. Enter the proving grounds, claim your flags, and dominate the realm.
              </p>
            </motion.div>

            {/* Feature Checklist */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15, ease: 'easeOut' }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1"
            >
              {FEATURE_ITEMS.map(({ icon: Icon, title, desc }, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3 rounded-xl border border-[#d8a856]/20 bg-[#0e0905]/70 p-3 backdrop-blur-md hover:border-[#ffd282]/40 transition-colors"
                >
                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[#d8a856]/40 bg-[#d8a856]/15 text-[#ffd282] shadow-[0_0_10px_rgba(216,168,86,0.25)]">
                    <Icon className="h-3.5 w-3.5" />
                  </div>
                  <div>
                    <h2 className="font-cinzel text-xs font-bold text-[#efe6d8] tracking-wider">
                      {title}
                    </h2>
                    <p className="text-[11px] text-[#9e8f7a] leading-tight mt-0.5">
                      {desc}
                    </p>
                  </div>
                </div>
              ))}
            </motion.div>

            {/* Left Footer Info & Developer Credit */}
            <div className="space-y-1.5 pt-1">
              <p className="font-cinzel text-[10px] tracking-widest text-[#d8a856]/50">
                ORGANIZED BY SMK NEGERI 8 JAKARTA · ALL RIGHTS RESERVED
              </p>
              <a
                href="https://github.com/farishhz"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 text-[11px] text-[#a89880] hover:text-[#ffd282] transition-colors"
              >
                <span className="font-mono text-[10px] text-[#d8a856]/70 group-hover:text-[#ffd282]">dev github:</span>
                <span className="font-semibold text-[#efe6d8] group-hover:text-[#ffd282] underline underline-offset-2">farishhz</span>
                <span className="text-[#d8a856]/40">•</span>
                <span className="text-[10px] text-[#d8a856]/80 font-cinzel">Founder &amp; Lead Developer</span>
              </a>
            </div>
          </div>

          {/* ─── Right Panel: Auth Card (Mobile & Desktop) ─── */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className={cn(
              'w-full max-w-[430px] mx-auto',
              contentClassName
            )}
          >
            {/* Mobile Header (Shown on <lg) */}
            <div className="flex flex-col items-center mb-3 lg:hidden">
              <img
                src="/assets/TDCTFIntro.webp"
                alt="TDCTF"
                className="w-28 sm:w-36 object-contain drop-shadow-[0_0_20px_rgba(216,168,86,0.45)] mb-1 select-none"
              />
              <span className="font-cinzel text-[9px] tracking-[0.25em] text-[#d8a856]/70 uppercase font-bold">
                SMKN 8 JAKARTA · CYBER ARENA
              </span>
            </div>

            {/* Citadel Obsidian Card */}
            <div className="relative rounded-2xl border border-[#d8a856]/30 bg-[#0b0704]/90 p-5 sm:p-8 backdrop-blur-2xl shadow-[0_12px_45px_rgba(0,0,0,0.85),0_0_35px_rgba(216,168,86,0.12)]">
              {/* Corner Accents */}
              <div className="pointer-events-none absolute -top-1 -left-1 h-3 w-3 border-t-2 border-l-2 border-[#ffd282]" />
              <div className="pointer-events-none absolute -top-1 -right-1 h-3 w-3 border-t-2 border-r-2 border-[#ffd282]" />
              <div className="pointer-events-none absolute -bottom-1 -left-1 h-3 w-3 border-b-2 border-l-2 border-[#ffd282]" />
              <div className="pointer-events-none absolute -bottom-1 -right-1 h-3 w-3 border-b-2 border-r-2 border-[#ffd282]" />

              {/* Form Content */}
              <div className="relative z-10 w-full">
                {children}
              </div>
            </div>

            {/* Mobile Footer note */}
            <div className="text-center mt-5 lg:hidden">
              <p className="font-cinzel text-[10px] tracking-widest text-[#d8a856]/50">
                &copy; 2026 TDCTF · SMKN 8 JAKARTA
              </p>
            </div>
          </motion.div>

        </div>
      </div>
    </div>
  )
}
