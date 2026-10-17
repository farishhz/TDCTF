"use client"

import React, { createContext, useContext, useState, useCallback, useEffect, useRef } from "react"
import { useRouter, usePathname } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"
import { playHeadshotSound, triggerAudioDuck } from "@/shared/lib/sound"

type TransitionPhase = "idle" | "closing" | "closed" | "opening"

export interface TransitionOptions {
  title?: string
  subtitle?: string
}

interface ArenaTransitionContextType {
  enterArena: (targetPath?: string, options?: TransitionOptions) => void
  transitionTo: (targetPath: string, options?: TransitionOptions) => void
  isTransitioning: boolean
}

const ArenaTransitionContext = createContext<ArenaTransitionContextType>({
  enterArena: () => {},
  transitionTo: () => {},
  isTransitioning: false,
})

export function useArenaTransition() {
  return useContext(ArenaTransitionContext)
}

interface ArenaTransitionProviderProps {
  children: React.ReactNode
}

export function ArenaTransitionProvider({ children }: ArenaTransitionProviderProps) {
  const router = useRouter()
  const pathname = usePathname()
  const [phase, setPhase] = useState<TransitionPhase>("idle")
  const targetPathRef = useRef<string>("/challenges")
  const timeoutRef = useRef<NodeJS.Timeout | null>(null)
  const [meta, setMeta] = useState<{ title: string; subtitle: string }>({
    title: "ENTERING ARENA",
    subtitle: "Cyber Defense Arena Active",
  })

  const clearTimer = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
      timeoutRef.current = null
    }
  }

  // Generic transition trigger (handles both entering arena & returning to home)
  const transitionTo = useCallback(
    (targetPath = "/challenges", options?: TransitionOptions) => {
      if (phase !== "idle") return
      clearTimer()

      targetPathRef.current = targetPath

      const isHome = targetPath === "/"
      setMeta({
        title: options?.title || (isHome ? "ENTERING CITADEL" : "ENTERING ARENA"),
        subtitle:
          options?.subtitle ||
          (isHome ? "Returning to TDCTF Realm" : "Cyber Defense Arena Active"),
      })

      // Audio feedback: duck background music & play sharp headshot/slam sound
      try {
        triggerAudioDuck(2400)
        playHeadshotSound(0.65)
      } catch {}

      // Lock body scroll during gate slam
      if (typeof document !== "undefined") {
        document.body.style.overflow = "hidden"
      }

      // Step 1: Gates Slam Shut (duration 0.38s)
      setPhase("closing")

      timeoutRef.current = setTimeout(() => {
        // Step 2: Gates are fully closed at center
        setPhase("closed")

        // Initiate route navigation while gates are locked
        router.push(targetPath)

        // Safety fallback: if navigation takes longer than 600ms, start opening gates anyway
        timeoutRef.current = setTimeout(() => {
          setPhase("opening")
          timeoutRef.current = setTimeout(() => {
            setPhase("idle")
            if (typeof document !== "undefined") {
              document.body.style.overflow = ""
            }
          }, 450)
        }, 600)
      }, 380)
    },
    [phase, router]
  )

  const enterArena = useCallback(
    (targetPath = "/challenges", options?: TransitionOptions) => {
      transitionTo(targetPath, options)
    },
    [transitionTo]
  )

  // Listen for route changes: when destination page loads, open the gates!
  useEffect(() => {
    if (phase === "closed" && pathname === targetPathRef.current) {
      clearTimer()

      // Small 120ms pause for the DOM of new page to paint cleanly before reveal
      timeoutRef.current = setTimeout(() => {
        setPhase("opening")

        timeoutRef.current = setTimeout(() => {
          setPhase("idle")
          if (typeof document !== "undefined") {
            document.body.style.overflow = ""
          }
        }, 450)
      }, 120)
    }
  }, [pathname, phase])

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      clearTimer()
      if (typeof document !== "undefined") {
        document.body.style.overflow = ""
      }
    }
  }, [])

  const isTransitioning = phase !== "idle"

  return (
    <ArenaTransitionContext.Provider value={{ enterArena, transitionTo, isTransitioning }}>
      {children}

      {/* =================================================================== */}
      {/* ARENA CITADEL GATES OVERLAY                                        */}
      {/* =================================================================== */}
      <AnimatePresence>
        {isTransitioning && (
          <div className="fixed inset-0 z-[9999] pointer-events-auto select-none overflow-hidden">
            {/* Left Gate Panel */}
            <motion.div
              initial={{ x: "-100%" }}
              animate={phase === "closing" || phase === "closed" ? { x: "0%" } : { x: "-100%" }}
              transition={{
                duration: phase === "closing" ? 0.38 : 0.45,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="fixed top-0 left-0 w-1/2 h-full bg-[#070503] flex items-center justify-end"
              style={{
                backgroundImage: `
                  radial-gradient(ellipse at 100% 50%, rgba(216,168,86,0.14) 0%, transparent 60%),
                  linear-gradient(90deg, #050302 0%, #090604 50%, #120d08 100%)
                `,
                borderRight: "2px solid rgba(216,168,86,0.85)",
                boxShadow: "20px 0 50px rgba(0,0,0,0.95), 4px 0 25px rgba(216,168,86,0.35)",
              }}
            >
              {/* Vertical Carved Rune Seam Lines */}
              <div className="absolute right-8 top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-[#d8a856]/30 to-transparent" />
              <div className="absolute right-16 top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-[#d8a856]/15 to-transparent" />
              <div className="absolute right-0 top-1/4 bottom-1/4 w-[3px] bg-gradient-to-b from-transparent via-[#f2c879] to-transparent shadow-[0_0_15px_#f2c879]" />
            </motion.div>

            {/* Right Gate Panel */}
            <motion.div
              initial={{ x: "100%" }}
              animate={phase === "closing" || phase === "closed" ? { x: "0%" } : { x: "100%" }}
              transition={{
                duration: phase === "closing" ? 0.38 : 0.45,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="fixed top-0 right-0 w-1/2 h-full bg-[#070503] flex items-center justify-start"
              style={{
                backgroundImage: `
                  radial-gradient(ellipse at 0% 50%, rgba(216,168,86,0.14) 0%, transparent 60%),
                  linear-gradient(270deg, #050302 0%, #090604 50%, #120d08 100%)
                `,
                borderLeft: "2px solid rgba(216,168,86,0.85)",
                boxShadow: "-20px 0 50px rgba(0,0,0,0.95), -4px 0 25px rgba(216,168,86,0.35)",
              }}
            >
              {/* Vertical Carved Rune Seam Lines */}
              <div className="absolute left-8 top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-[#d8a856]/30 to-transparent" />
              <div className="absolute left-16 top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-[#d8a856]/15 to-transparent" />
              <div className="absolute left-0 top-1/4 bottom-1/4 w-[3px] bg-gradient-to-b from-transparent via-[#f2c879] to-transparent shadow-[0_0_15px_#f2c879]" />
            </motion.div>

            {/* Central Seam Light Flare & Emblem Lockup */}
            <AnimatePresence>
              {(phase === "closing" || phase === "closed") && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.08 }}
                  transition={{ duration: 0.22, ease: "easeOut" }}
                  className="fixed inset-0 z-[10000] flex flex-col items-center justify-center pointer-events-none"
                >
                  {/* Central Seam Vertical Light Flare */}
                  <div className="absolute inset-y-0 w-[2px] bg-gradient-to-b from-transparent via-[#f2c879] to-transparent shadow-[0_0_30px_#f2c879]" />

                  {/* Radial Amber Aura */}
                  <div className="absolute w-80 h-80 sm:w-96 sm:h-96 rounded-full bg-amber-500/25 blur-3xl animate-pulse" />

                  {/* Center Emblem Lockup */}
                  <div className="relative z-10 flex flex-col items-center">
                    {/* Golden Shield Ring Frame with TDCTFIntro.webp */}
                    <div className="relative w-28 h-28 sm:w-36 sm:h-36 md:w-44 md:h-44 flex items-center justify-center">
                      {/* Pulsing Golden Aura */}
                      <div className="absolute inset-0 rounded-full bg-amber-500/30 blur-2xl animate-pulse pointer-events-none" />

                      {/* Spinning golden dashed rune ring */}
                      <div className="absolute -inset-2.5 sm:-inset-3.5 rounded-full border border-dashed border-[#d8a856]/50 animate-spin [animation-duration:18s] pointer-events-none" />
                      <div className="absolute -inset-5 sm:-inset-7 rounded-full border border-[#d8a856]/20 pointer-events-none" />

                      {/* Medallion Image */}
                      <div className="relative w-full h-full select-none">
                        <Image
                          src="/assets/TDCTFIntro.webp"
                          alt="TDCTF Medallion"
                          fill
                          priority
                          sizes="(max-width: 640px) 112px, (max-width: 768px) 144px, 176px"
                          className="object-contain filter drop-shadow-[0_0_25px_rgba(216,168,86,0.85)] drop-shadow-[0_0_50px_rgba(255,140,60,0.4)] select-none"
                        />
                      </div>
                    </div>

                    {/* Transition Title & Callout */}
                    <div className="mt-5 flex flex-col items-center text-center">
                      <span
                        className="text-base sm:text-lg font-black tracking-[0.45em] text-[#f2c879] uppercase drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]"
                        style={{ fontFamily: "'Cinzel', Georgia, serif" }}
                      >
                        {meta.title}
                      </span>
                      <span className="font-mono text-[10px] sm:text-[11px] text-[#b8ac97] tracking-[0.25em] uppercase mt-1">
                        {meta.subtitle}
                      </span>

                      {/* Energy Bar */}
                      <div className="w-36 h-1 mt-3.5 bg-black/70 rounded-full overflow-hidden border border-[#d8a856]/40">
                        <div className="h-full bg-gradient-to-r from-[#d8a856] via-[#f2c879] to-[#d8a856] animate-pulse w-full shadow-[0_0_8px_#f2c879]" />
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}
      </AnimatePresence>
    </ArenaTransitionContext.Provider>
  )
}
