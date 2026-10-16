'use client'

import React, { useEffect, useRef, useState, useCallback } from 'react'
import { Volume2, VolumeX, Shield } from 'lucide-react'

export default function ChallengeSoundtrack() {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const isDuckingRef = useRef(false)
  const duckTimeoutRef = useRef<NodeJS.Timeout | null>(null)
  const fadeIntervalRef = useRef<NodeJS.Timeout | null>(null)

  // Subtle, atmospheric battle volume (22%)
  const TARGET_VOLUME = 0.22
  const DUCK_VOLUME = 0.04

  // Smoothly ramp volume from current to target over durationMs
  const rampVolume = useCallback((targetVol: number, durationMs = 300) => {
    const audio = audioRef.current
    if (!audio || audio.muted) return

    if (fadeIntervalRef.current) clearInterval(fadeIntervalRef.current)

    const steps = 12
    const stepInterval = Math.max(16, Math.floor(durationMs / steps))
    const initialVol = audio.volume
    const diff = targetVol - initialVol
    let currentStep = 0

    fadeIntervalRef.current = setInterval(() => {
      currentStep++
      const progress = currentStep / steps
      const newVol = Math.max(0, Math.min(1, initialVol + diff * progress))
      audio.volume = newVol

      if (currentStep >= steps) {
        if (fadeIntervalRef.current) clearInterval(fadeIntervalRef.current)
        audio.volume = targetVol
      }
    }, stepInterval)
  }, [])

  // Initialize audio and ducking listener
  useEffect(() => {
    const audio = new Audio('/sounds/its_tigri-sword-5-190725.mp3')
    audio.loop = true
    audio.preload = 'auto'
    audioRef.current = audio

    const savedMute = localStorage.getItem('tdctf_challenges_bgm_muted') === 'true'
    if (savedMute) {
      setIsMuted(true)
      audio.muted = true
    }

    const startPlayback = async () => {
      if (savedMute) return
      try {
        await audio.play()
        audio.volume = 0
        rampVolume(TARGET_VOLUME, 1200)
        setIsPlaying(true)
      } catch {
        // Autoplay policy prevented immediate playback; wait for user interaction
        setIsPlaying(false)
      }
    }

    startPlayback()

    // Unlock playback on first click/keypress if autoplay was blocked
    const handleFirstInteraction = () => {
      const userMuted = localStorage.getItem('tdctf_challenges_bgm_muted') === 'true'
      if (!userMuted && audio.paused) {
        audio.play().then(() => {
          audio.volume = 0
          rampVolume(TARGET_VOLUME, 1200)
          setIsPlaying(true)
        }).catch(() => {})
      }
      window.removeEventListener('click', handleFirstInteraction)
      window.removeEventListener('keydown', handleFirstInteraction)
    }

    window.addEventListener('click', handleFirstInteraction, { once: true, passive: true })
    window.addEventListener('keydown', handleFirstInteraction, { once: true, passive: true })

    // Audio Ducking Listener: when notification or sound effect fires
    const handleAudioDuck = (e: Event) => {
      const customEvent = e as CustomEvent<{ durationMs?: number }>
      const duration = customEvent.detail?.durationMs || 2800

      if (!audioRef.current || audioRef.current.paused || audioRef.current.muted) return

      isDuckingRef.current = true
      // Duck smoothly to 4% in 140ms
      rampVolume(DUCK_VOLUME, 140)

      if (duckTimeoutRef.current) clearTimeout(duckTimeoutRef.current)
      duckTimeoutRef.current = setTimeout(() => {
        isDuckingRef.current = false
        // Smoothly fade back up to normal volume in 500ms
        rampVolume(TARGET_VOLUME, 500)
      }, duration)
    }

    window.addEventListener('tdctf-audio-duck', handleAudioDuck)

    // Tab visibility handling: pause in background, resume when active
    const handleVisibilityChange = () => {
      if (document.hidden) {
        if (!audio.paused) audio.pause()
      } else {
        const userMuted = localStorage.getItem('tdctf_challenges_bgm_muted') === 'true'
        if (!userMuted && isPlaying) {
          audio.play().catch(() => {})
        }
      }
    }

    document.addEventListener('visibilitychange', handleVisibilityChange)

    return () => {
      if (fadeIntervalRef.current) clearInterval(fadeIntervalRef.current)
      if (duckTimeoutRef.current) clearTimeout(duckTimeoutRef.current)
      window.removeEventListener('click', handleFirstInteraction)
      window.removeEventListener('keydown', handleFirstInteraction)
      window.removeEventListener('tdctf-audio-duck', handleAudioDuck)
      document.removeEventListener('visibilitychange', handleVisibilityChange)
      audio.pause()
      audio.src = ''
      audioRef.current = null
    }
  }, [rampVolume, TARGET_VOLUME, isPlaying])

  const toggleSound = (e: React.MouseEvent) => {
    e.stopPropagation()
    const audio = audioRef.current
    if (!audio) return

    if (isPlaying && !audio.paused) {
      audio.pause()
      setIsPlaying(false)
      setIsMuted(true)
      localStorage.setItem('tdctf_challenges_bgm_muted', 'true')
    } else {
      audio.muted = false
      audio.play().then(() => {
        audio.volume = 0
        rampVolume(TARGET_VOLUME, 600)
        setIsPlaying(true)
        setIsMuted(false)
        localStorage.setItem('tdctf_challenges_bgm_muted', 'false')
      }).catch((err) => console.error('Playback error:', err))
    }
  }

  return (
    <div className="fixed bottom-4 left-4 sm:bottom-6 sm:left-6 z-40 select-none">
      <button
        type="button"
        onClick={toggleSound}
        className={`group flex items-center gap-2.5 px-3 py-2 sm:px-3.5 sm:py-2.5 rounded-full border transition-all duration-300 shadow-[0_8px_24px_rgba(0,0,0,0.7)] backdrop-blur-md cursor-pointer ${
          isPlaying
            ? 'border-amber-400/50 bg-[#060402]/90 shadow-[0_0_20px_rgba(216,168,86,0.3)] hover:border-amber-400 hover:scale-105'
            : 'border-white/10 bg-[#060402]/80 hover:border-white/30 hover:bg-[#060402]/95 hover:scale-105 opacity-80 hover:opacity-100'
        }`}
        title={
          isPlaying
            ? 'Arena Sword Soundtrack: Playing (Click to Mute)'
            : 'Arena Sword Soundtrack: Muted (Click to Play)'
        }
      >
        {/* Equalizer animation or Mute Icon */}
        <div className="flex items-center justify-center w-5 h-5 relative text-amber-400">
          {isPlaying ? (
            <div className="flex items-end gap-[2px] h-3.5 w-3.5">
              <span className="w-[2.5px] bg-amber-400 rounded-full animate-[pulse_0.8s_ease-in-out_infinite] h-2" />
              <span className="w-[2.5px] bg-amber-400 rounded-full animate-[pulse_0.5s_ease-in-out_infinite] h-3.5" />
              <span className="w-[2.5px] bg-amber-400 rounded-full animate-[pulse_0.7s_ease-in-out_infinite] h-2.5" />
            </div>
          ) : (
            <VolumeX className="w-4 h-4 text-gray-400 group-hover:text-amber-400 transition-colors" />
          )}
        </div>

        {/* Text Label */}
        <div className="flex flex-col text-left font-cinzel">
          <span className="text-[9px] sm:text-[10px] font-bold tracking-[0.18em] text-amber-300 uppercase leading-none">
            {isPlaying ? 'ARENA BGM' : 'ARENA BGM'}
          </span>
          <span className="text-[7.5px] font-mono tracking-wider text-amber-400/80 uppercase mt-0.5 leading-none">
            {isPlaying ? 'PLAYING' : 'MUTED'}
          </span>
        </div>
      </button>
    </div>
  )
}
