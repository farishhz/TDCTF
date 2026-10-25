'use client'

import React, { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Lock, Clock } from 'lucide-react'
import type { Event } from '@/shared/types'

export interface CompetitionEndModalProps {
  event: Event | null
  isOpen: boolean
  onClose: () => void
  autoCloseDuration?: number // default: 8000ms
}

export default function CompetitionEndModal({
  event,
  isOpen,
  onClose,
  autoCloseDuration = 8000,
}: CompetitionEndModalProps) {
  const [mounted, setMounted] = React.useState(false)
  const soundPlayedRef = useRef(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  // Play audio when modal opens
  useEffect(() => {
    if (isOpen && !soundPlayedRef.current) {
      soundPlayedRef.current = true
      try {
        const audio = new Audio('/sounds/notif.mp3')
        audio.volume = 0.7
        audio.play().catch(() => {
          // Ignore autoplay restriction errors safely
        })
      } catch {
        // Safe fallback
      }
    }

    if (!isOpen) {
      soundPlayedRef.current = false
    }
  }, [isOpen])

  // Auto-dismiss timer
  useEffect(() => {
    if (!isOpen) return

    const timer = setTimeout(() => {
      onClose()
    }, autoCloseDuration)

    return () => clearTimeout(timer)
  }, [isOpen, onClose, autoCloseDuration])

  // ESC key handler
  useEffect(() => {
    if (!isOpen) return

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  if (!mounted || !event) return null

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-3 sm:p-5 overflow-hidden select-none">
          {/* Subtle dark backdrop with lightweight blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm"
          />

          {/* Modal Container with large, grand dimensions and GPU-accelerated spring transform */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 22 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 16 }}
            transition={{ type: 'spring', duration: 0.45, bounce: 0.08 }}
            style={{ willChange: 'transform, opacity' }}
            className="relative z-10 w-[96vw] max-w-[820px] sm:max-w-[920px] md:max-w-[1020px] lg:max-w-[1100px] aspect-[2032/774] filter drop-shadow-[0_25px_60px_rgba(0,0,0,0.95)]"
          >
            {/* Ornate fantasy challenge frame background */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/notifikasi/info_challenges.webp"
              alt="Competition Ended Frame"
              loading="eager"
              fetchPriority="high"
              decoding="sync"
              className="absolute inset-0 w-full h-full object-contain pointer-events-none z-0"
            />

            {/* Ambient cyan-emerald aura glow behind the slab */}
            <div className="absolute inset-[20%] rounded-full bg-cyan-500/15 blur-2xl pointer-events-none z-0" />

            {/* Inner Content positioned STRICTLY inside the dark stone slab:
                top: 39% (below top gold rail y=295)
                bottom: 34% (above bottom gold rail y=515)
                left: 17% (inside left gold wing x=330)
                right: 17% (inside right gold wing x=1710)
            */}
            <div
              className="absolute z-10 flex flex-col justify-between select-none px-3 sm:px-5 py-1 sm:py-2 overflow-hidden"
              style={{
                top: '39%',
                bottom: '34%',
                left: '17%',
                right: '17%',
              }}
            >
              {/* Top Row: Lock Status Badge & Close Button */}
              <div className="flex items-center justify-between min-w-0 leading-none">
                <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
                  <div className="flex items-center gap-1 sm:gap-1.5 px-2 sm:px-2.5 py-0.5 rounded-full bg-cyan-950/90 border border-cyan-400/50 text-cyan-300 shadow-[0_0_10px_rgba(6,182,212,0.4)]">
                    <Lock size={10} className="text-cyan-300 animate-pulse shrink-0 sm:w-3 sm:h-3" />
                    <span className="font-mono text-[8px] sm:text-[9.5px] md:text-[10.5px] font-black uppercase tracking-widest leading-none">
                      SCOREBOARD FROZEN
                    </span>
                  </div>
                  <span className="shrink-0 bg-gradient-to-r from-cyan-600 to-blue-600 border border-cyan-300/40 text-white font-black px-1.5 sm:px-2 py-0.5 rounded text-[7px] sm:text-[8px] md:text-[9px] tracking-wider font-mono shadow-[0_0_8px_rgba(6,182,212,0.6)]">
                    ENDED
                  </span>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  className="shrink-0 rounded-full p-1 text-gray-300 hover:text-white hover:bg-white/15 bg-black/40 border border-white/10 transition-all active:scale-95 shadow-md"
                  aria-label="Tutup notifikasi"
                >
                  <X size={13} className="sm:w-3.5 sm:h-3.5" />
                </button>
              </div>

              {/* Center Content: Title, Event Name, and Freeze Description */}
              <div className="flex flex-col justify-center min-w-0 my-auto">
                <h2 className="truncate text-[13px] sm:text-[16px] md:text-[18px] font-black tracking-wide uppercase text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.95)] leading-tight">
                  KOMPETISI TELAH SELESAI
                </h2>

                <div className="truncate text-[10px] sm:text-[12px] md:text-[13px] font-extrabold text-amber-300 drop-shadow-[0_1px_2px_rgba(0,0,0,0.9)] mt-0.5 leading-tight">
                  {event.name}
                </div>

                <p className="text-[8px] sm:text-[10px] md:text-[11px] text-cyan-100/90 leading-tight line-clamp-2 max-w-[98%] mt-0.5">
                  Batas waktu resmi telah berakhir. Peringkat scoreboard telah dikunci permanen, dan pengiriman flag beralih ke Mode Latihan.
                </p>
              </div>

              {/* Bottom Row: Progress Bar strictly inside the dark stone slab */}
              <div className="w-full flex flex-col gap-0.5 sm:gap-1">
                <div className="flex items-center justify-between text-[7px] sm:text-[8px] md:text-[9px] text-cyan-300/80 font-mono leading-none px-0.5">
                  <span className="flex items-center gap-1">
                    <Clock size={8} className="text-cyan-400 sm:w-2.5 sm:h-2.5" />
                    <span>Otomatis menutup</span>
                  </span>
                  <span className="font-semibold text-cyan-300">Skor Terkunci</span>
                </div>
                <div className="w-full h-[2px] bg-cyan-950/90 rounded-full overflow-hidden pointer-events-none border border-cyan-500/20">
                  <div className="h-full bg-gradient-to-r from-amber-400 via-cyan-400 to-emerald-400 animate-toast-progress-8s shadow-[0_0_8px_rgba(6,182,212,0.8)]" />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  )
}
