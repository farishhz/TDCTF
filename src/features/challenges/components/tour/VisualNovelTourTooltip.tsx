'use client'

import React, { useEffect, useState, useRef } from 'react'
import { createPortal } from 'react-dom'
import type { TooltipRenderProps } from 'react-joyride'
import { FastForward, ChevronRight, ChevronLeft, X } from 'lucide-react'
import { playVnStepSound } from '../../lib/vn-sounds'

export interface VisualNovelStepData {
  speaker?: string
  speakerRole?: string
  avatar?: string
  theme?: 'rama' | 'ravana'
}

export default function VisualNovelTourTooltip(props: TooltipRenderProps) {
  const {
    backProps,
    closeProps,
    index,
    isLastStep,
    primaryProps,
    skipProps,
    step,
    tooltipProps,
    size,
  } = props

  const [mounted, setMounted] = useState(false)
  const [displayedText, setDisplayedText] = useState('')
  const [isTyping, setIsTyping] = useState(true)
  const typingTimerRef = useRef<NodeJS.Timeout | null>(null)

  useEffect(() => {
    setMounted(true)
  }, [])

  const data = (step.data as VisualNovelStepData) || {}
  const isRavana = data.theme === 'ravana' || step.target === '[data-tour="challenge-card"]'

  // Play dialogue SFX on mount and transitions
  useEffect(() => {
    playVnStepSound(index, isRavana)
  }, [index, isRavana])

  const fullContent = String(step.content || '')

  // Typewriter effect on step / content change
  useEffect(() => {
    if (typingTimerRef.current) {
      clearInterval(typingTimerRef.current)
    }

    setDisplayedText('')
    setIsTyping(true)

    let charIndex = 0
    // Fast snappy typewriter speed (approx 14ms per 2 chars = ~70 chars/sec)
    typingTimerRef.current = setInterval(() => {
      charIndex += 2
      if (charIndex >= fullContent.length) {
        setDisplayedText(fullContent)
        setIsTyping(false)
        if (typingTimerRef.current) clearInterval(typingTimerRef.current)
      } else {
        setDisplayedText(fullContent.slice(0, charIndex))
      }
    }, 14)

    return () => {
      if (typingTimerRef.current) clearInterval(typingTimerRef.current)
    }
  }, [index, fullContent])

  // Instant skip typing if user clicks dialogue
  const handleDialogueClick = () => {
    if (isTyping) {
      if (typingTimerRef.current) clearInterval(typingTimerRef.current)
      setDisplayedText(fullContent)
      setIsTyping(false)
    }
  }

  const speakerName = isRavana ? 'RAHWANA' : 'SRI RAMA'
  const speakerSub = isRavana ? 'DEMON OVERLORD' : 'PINAKA GUARDIAN'
  const avatarUrl =
    data.avatar ||
    (isRavana
      ? '/assets/dialogchar/ravana_boss.webp'
      : '/assets/dialogchar/rama_welcome.webp')

  if (!mounted || typeof document === 'undefined') {
    return null
  }

  return createPortal(
    <div
      ref={tooltipProps.ref}
      role={tooltipProps.role}
      aria-modal={tooltipProps['aria-modal']}
      className="fixed inset-x-0 bottom-3 sm:bottom-6 z-[10005] flex items-end justify-center px-3 sm:px-6 pointer-events-none select-none"
    >
      <style>{`
        @keyframes p3rBustSlide {
          0% {
            opacity: 0;
            transform: translateY(24px) scale(0.95);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        @keyframes p3rBannerSlide {
          0% {
            opacity: 0;
            transform: translateY(18px) scale(0.98);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        .p3r-bust-animate {
          animation: p3rBustSlide 0.35s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .p3r-banner-animate {
          animation: p3rBannerSlide 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>

      <div className="pointer-events-auto w-full max-w-4xl relative flex items-end">
        {/* ============================================================== */}
        {/* CHARACTER BUST (Persona 3 Reload Cutout Sprite with Animation) */}
        {/* ============================================================== */}
        <div
          key={`bust-${index}`}
          className="relative shrink-0 z-30 -mr-4 sm:-mr-8 pointer-events-none self-end p3r-bust-animate"
        >
          {/* Angled Silhouette Frame */}
          <div
            className={`relative h-44 w-32 sm:h-64 sm:w-48 md:h-72 md:w-56 overflow-hidden rounded-none border-2 shadow-2xl transition-colors duration-300 ${
              isRavana ? 'border-rose-500' : 'border-[#e7a83e]'
            }`}
            style={{
              clipPath: 'polygon(0 0, 100% 4%, 88% 100%, 0% 98%)',
              backgroundColor: isRavana ? '#160408' : '#0e0905',
              boxShadow: isRavana
                ? '0 16px 36px rgba(0,0,0,0.85), inset 0 0 24px rgba(225,29,72,0.3)'
                : '0 16px 36px rgba(0,0,0,0.85), inset 0 0 24px rgba(231,168,62,0.3)',
            }}
          >
            {/* Character Image Cutout */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={avatarUrl}
              alt={speakerName}
              className="h-full w-full object-cover object-top filter contrast-[1.05] brightness-[1.02] transition-opacity duration-300"
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).style.display = 'none'
              }}
            />

            {/* Bottom Dark Gradient Fade */}
            <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black via-black/60 to-transparent pointer-events-none" />
          </div>

          {/* Persona Speaker Tag / Nameplate (Angled Ribbon) */}
          <div
            className="absolute -bottom-2 -left-2 z-40 transform -rotate-3 transition-transform hover:scale-105 pointer-events-auto"
            style={{ filter: 'drop-shadow(0 4px 14px rgba(0,0,0,0.8))' }}
          >
            <div
              className={`relative px-4 py-1.5 text-white shadow-xl ${
                isRavana
                  ? 'bg-gradient-to-r from-rose-600 to-red-800'
                  : 'bg-gradient-to-r from-[#e7a83e] via-[#c68928] to-[#8e5120]'
              }`}
              style={{
                clipPath: 'polygon(0 0, 100% 0, 92% 100%, 0% 100%)',
              }}
            >
              <div className="flex items-center gap-1.5 pr-3">
                <span className="text-[12px] sm:text-[13px] font-black tracking-widest font-mono uppercase text-white drop-shadow">
                  {speakerName}
                </span>
                <span className="text-[9px] font-bold tracking-wider px-1.5 py-0.2 rounded bg-black/60 text-white/95 uppercase font-mono">
                  TALK
                </span>
              </div>
              <div className="text-[8px] font-black uppercase tracking-wider text-black/80 -mt-0.5 font-sans">
                {speakerSub}
              </div>
            </div>
          </div>
        </div>

        {/* ============================================================== */}
        {/* PERSONA 3 RELOAD DIALOGUE BANNER (Angled Obsidian Box)         */}
        {/* ============================================================== */}
        <div
          key={`banner-${index}`}
          className="relative flex-1 min-w-0 z-20 p3r-banner-animate cursor-pointer"
          onClick={handleDialogueClick}
          title={isTyping ? 'Klik untuk mempercepat teks' : undefined}
        >
          {/* Layer 1: Background Offset Accent Edge (Persona Comic Cut) */}
          <div
            className={`absolute -inset-1 opacity-90 transition-all duration-300 ${
              isRavana
                ? 'bg-gradient-to-r from-rose-600 via-red-600 to-rose-700'
                : 'bg-gradient-to-r from-[#d8a856] via-[#e7a83e] to-[#b3741e]'
            }`}
            style={{
              clipPath: 'polygon(2% 0%, 100% 2%, 98% 100%, 0% 98%)',
              transform: 'translate(4px, 4px)',
              filter: isRavana
                ? 'drop-shadow(0 12px 28px rgba(225,29,72,0.4))'
                : 'drop-shadow(0 12px 28px rgba(231,168,62,0.35))',
            }}
          />

          {/* Layer 2: Main Dialogue Polygon Body (Obsidian Dark with Golden Rim) */}
          <div
            className="relative overflow-hidden p-4 sm:p-5 md:p-6 text-white border-2 backdrop-blur-2xl transition-all duration-300"
            style={{
              clipPath: 'polygon(2% 0%, 100% 2%, 98% 100%, 0% 98%)',
              backgroundColor: isRavana ? '#120408' : '#0a0704',
              borderColor: isRavana ? '#f43f5e' : '#e7a83e',
              boxShadow: isRavana
                ? '0 20px 50px rgba(0,0,0,0.9), inset 0 1px 1px rgba(244,63,94,0.3)'
                : '0 20px 50px rgba(0,0,0,0.9), inset 0 1px 1px rgba(231,168,62,0.3)',
            }}
          >
            {/* Top Sheen Line */}
            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-white/30 to-transparent" />

            {/* Speech Wedge Pointing to Speaker */}
            <div
              className="absolute -left-2.5 top-10 w-4 h-6 border-l-2 border-b-2"
              style={{
                clipPath: 'polygon(100% 0, 0 50%, 100% 100%)',
                backgroundColor: isRavana ? '#120408' : '#0a0704',
                borderColor: isRavana ? '#f43f5e' : '#e7a83e',
              }}
            />

            {/* Header / Meta Row */}
            <div className="flex items-center justify-between gap-3 mb-2 pl-6 sm:pl-8">
              {/* Step Title / Phase */}
              <div className="flex items-center gap-2 min-w-0">
                <span
                  className={`inline-block text-[10px] font-black uppercase tracking-widest font-mono px-2 py-0.5 rounded-sm ${
                    isRavana
                      ? 'bg-rose-950/90 text-rose-300 border border-rose-500/50'
                      : 'bg-amber-950/90 text-amber-300 border border-amber-500/50'
                  }`}
                >
                  <span>{`PHASE ${String(index + 1).padStart(2, '0')} / ${String(size).padStart(2, '0')}`}</span>
                </span>

                {step.title && (
                  <h3
                    className={`text-xs sm:text-sm font-black tracking-wide uppercase italic truncate ${
                      isRavana ? 'text-rose-200' : 'text-amber-200'
                    }`}
                  >
                    {step.title}
                  </h3>
                )}
              </div>

              {/* Close Button (X) */}
              <button
                type="button"
                {...closeProps}
                className="shrink-0 inline-flex h-6 w-6 items-center justify-center rounded border border-white/20 bg-black/60 text-neutral-400 hover:text-white hover:bg-neutral-800 transition"
                title="Tutup Panduan"
                aria-label="Tutup Panduan"
                onClick={(e) => {
                  e.stopPropagation()
                  closeProps.onClick(e)
                }}
              >
                <X size={14} />
              </button>
            </div>

            {/* Dialogue Text with Typewriter Effect */}
            <div className="pl-6 sm:pl-8 pr-2 my-2 sm:my-3 min-h-[46px] sm:min-h-[54px] flex items-center">
              <p className="text-[13px] sm:text-[14.5px] md:text-[15px] font-bold leading-relaxed tracking-wide text-neutral-100 font-sans antialiased drop-shadow">
                {displayedText}
                {/* Typewriter active cursor */}
                {isTyping && (
                  <span
                    className={`inline-block w-1.5 h-4 ml-1 align-middle animate-pulse ${
                      isRavana ? 'bg-rose-400' : 'bg-amber-400'
                    }`}
                  />
                )}
                {/* JRPG prompt arrow when done typing */}
                {!isTyping && (
                  <span
                    className={`inline-block ml-2 text-xs animate-bounce ${
                      isRavana ? 'text-rose-400' : 'text-amber-400'
                    }`}
                  >
                    ▼
                  </span>
                )}
              </p>
            </div>

            {/* Bottom Persona Action Bar */}
            <div
              className="flex items-center justify-between pt-3 mt-1 border-t border-white/10 pl-6 sm:pl-8"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Skip Option */}
              {!isLastStep ? (
                <button
                  type="button"
                  {...skipProps}
                  className="flex items-center gap-1.5 text-[11px] font-bold tracking-wider uppercase text-neutral-400 hover:text-amber-300 transition-colors font-mono"
                >
                  <FastForward size={13} />
                  <span>Lewati (Skip)</span>
                </button>
              ) : (
                <div />
              )}

              {/* Navigation Action Buttons */}
              <div className="flex items-center gap-2 sm:gap-3">
                {/* Back Button */}
                {index > 0 && (
                  <button
                    type="button"
                    {...backProps}
                    className="inline-flex h-8 items-center gap-1 px-3 rounded-none text-xs font-bold tracking-wider uppercase border border-neutral-700 bg-neutral-900/90 text-neutral-300 hover:border-neutral-400 hover:text-white transition font-mono"
                    style={{
                      clipPath: 'polygon(8% 0%, 100% 0%, 92% 100%, 0% 100%)',
                    }}
                  >
                    <ChevronLeft size={14} />
                    <span>Kembali</span>
                  </button>
                )}

                {/* Primary Choice / Next Button (Persona Choice Box Style) */}
                <button
                  type="button"
                  {...primaryProps}
                  className={`relative inline-flex h-9 items-center gap-2 px-5 sm:px-6 text-xs sm:text-[13px] tracking-wider uppercase transition-all duration-200 active:scale-95 shadow-lg ${
                    isRavana
                      ? 'bg-rose-600 hover:bg-rose-500 text-white font-bold'
                      : 'bg-gradient-to-r from-amber-400 via-amber-300 to-yellow-200 hover:from-amber-300 hover:to-white text-black font-black'
                  }`}
                  style={{
                    clipPath: 'polygon(8% 0%, 100% 0%, 92% 100%, 0% 100%)',
                    filter: isRavana
                      ? 'drop-shadow(0 4px 14px rgba(225,29,72,0.4))'
                      : 'drop-shadow(0 4px 14px rgba(231,168,62,0.4))',
                  }}
                >
                  <span className="tracking-wide">
                    {isLastStep ? 'Mulai Bertarung!' : 'Lanjut'}
                  </span>
                  <ChevronRight size={15} strokeWidth={2.5} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body
  )
}
