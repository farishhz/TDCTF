"use client"

import React, { useEffect, useRef, useState, useCallback } from "react"
import { Volume2, VolumeX, Music } from "lucide-react"

export default function PinakaSoundtrack() {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [hasInteracted, setHasInteracted] = useState(false)
  const fadeIntervalRef = useRef<NodeJS.Timeout | null>(null)

  // Target ambient volume (28% for subtle atmospheric immersion)
  const TARGET_VOLUME = 0.28

  // Helper: Fade in audio volume smoothly over ~1.2s
  const fadeInAudio = useCallback((audio: HTMLAudioElement) => {
    if (fadeIntervalRef.current) clearInterval(fadeIntervalRef.current)
    audio.volume = 0
    let vol = 0
    const step = TARGET_VOLUME / 15
    fadeIntervalRef.current = setInterval(() => {
      vol = Math.min(TARGET_VOLUME, vol + step)
      audio.volume = vol
      if (vol >= TARGET_VOLUME) {
        if (fadeIntervalRef.current) clearInterval(fadeIntervalRef.current)
      }
    }, 80)
  }, [TARGET_VOLUME])

  // Initialize and handle playback
  useEffect(() => {
    const audio = new Audio("/sounds/ed-musicproductions-battlefield-358687.mp3")
    audio.loop = true
    audio.preload = "auto"
    audioRef.current = audio

    // Check saved user mute preference
    const savedMute = localStorage.getItem("tdctf_home_bgm_muted") === "true"
    if (savedMute) {
      setIsMuted(true)
      audio.muted = true
    }

    const startPlayback = async () => {
      if (savedMute) return
      try {
        await audio.play()
        fadeInAudio(audio)
        setIsPlaying(true)
        setHasInteracted(true)
      } catch {
        // Autoplay policy prevented immediate playback; wait for user interaction
        setIsPlaying(false)
      }
    }

    startPlayback()

    // Listen for first user click/scroll anywhere on the page if autoplay was blocked
    const handleFirstInteraction = () => {
      const userMuted = localStorage.getItem("tdctf_home_bgm_muted") === "true"
      if (!userMuted && audio.paused) {
        audio.play().then(() => {
          fadeInAudio(audio)
          setIsPlaying(true)
          setHasInteracted(true)
        }).catch(() => {})
      }
      window.removeEventListener("click", handleFirstInteraction)
      window.removeEventListener("keydown", handleFirstInteraction)
    }

    window.addEventListener("click", handleFirstInteraction, { once: true, passive: true })
    window.addEventListener("keydown", handleFirstInteraction, { once: true, passive: true })

    // Pause audio when user leaves the browser tab; resume when returning
    const handleVisibilityChange = () => {
      if (document.hidden) {
        if (!audio.paused) {
          audio.pause()
        }
      } else {
        const userMuted = localStorage.getItem("tdctf_home_bgm_muted") === "true"
        if (!userMuted && !audio.paused && isPlaying) {
          audio.play().catch(() => {})
        } else if (!userMuted && isPlaying) {
          audio.play().catch(() => {})
        }
      }
    }

    document.addEventListener("visibilitychange", handleVisibilityChange)

    return () => {
      if (fadeIntervalRef.current) clearInterval(fadeIntervalRef.current)
      window.removeEventListener("click", handleFirstInteraction)
      window.removeEventListener("keydown", handleFirstInteraction)
      document.removeEventListener("visibilitychange", handleVisibilityChange)
      audio.pause()
      audio.src = ""
      audioRef.current = null
    }
  }, [fadeInAudio, isPlaying])

  // Toggle Play / Mute
  const toggleSound = (e: React.MouseEvent) => {
    e.stopPropagation()
    const audio = audioRef.current
    if (!audio) return

    if (isPlaying && !audio.paused) {
      // Mute / Pause
      audio.pause()
      setIsPlaying(false)
      setIsMuted(true)
      localStorage.setItem("tdctf_home_bgm_muted", "true")
    } else {
      // Play / Unmute
      audio.muted = false
      audio.play().then(() => {
        fadeInAudio(audio)
        setIsPlaying(true)
        setIsMuted(false)
        localStorage.setItem("tdctf_home_bgm_muted", "false")
      }).catch((err) => console.error("Playback error:", err))
    }
  }

  return (
    <div className="fixed bottom-4 left-4 sm:bottom-6 sm:left-6 z-40 select-none">
      <button
        type="button"
        onClick={toggleSound}
        className={`group flex items-center gap-2.5 px-3 py-2 sm:px-3.5 sm:py-2.5 rounded-full border transition-all duration-300 shadow-[0_8px_24px_rgba(0,0,0,0.7)] backdrop-blur-md cursor-pointer ${
          isPlaying
            ? "border-[#ffd282]/60 bg-[#060402]/90 shadow-[0_0_20px_rgba(216,168,86,0.3)] hover:border-[#ffd282] hover:scale-105"
            : "border-[#d8a856]/30 bg-[#060402]/80 hover:border-[#d8a856]/70 hover:bg-[#060402]/95 hover:scale-105 opacity-80 hover:opacity-100"
        }`}
        title={
          isPlaying
            ? "Battlefield Ambience: Playing (Click to Mute)"
            : "Battlefield Ambience: Muted (Click to Play)"
        }
      >
        {/* Animated Equalizer Waveform or Mute Icon */}
        <div className="flex items-center justify-center w-5 h-5 relative text-[#ffd282]">
          {isPlaying ? (
            <div className="flex items-end gap-[2px] h-3.5 w-3.5">
              <span className="w-[2.5px] bg-[#ffd282] rounded-full animate-[pulse_0.8s_ease-in-out_infinite] h-2" />
              <span className="w-[2.5px] bg-[#ffd282] rounded-full animate-[pulse_0.5s_ease-in-out_infinite] h-3.5" />
              <span className="w-[2.5px] bg-[#ffd282] rounded-full animate-[pulse_0.7s_ease-in-out_infinite] h-2.5" />
            </div>
          ) : (
            <VolumeX className="w-4 h-4 text-[#d8a856]/70 group-hover:text-[#ffd282] transition-colors" />
          )}
        </div>

        {/* Text Label */}
        <div className="flex flex-col text-left font-cinzel">
          <span className="text-[9px] sm:text-[10px] font-bold tracking-[0.18em] text-[#ffd282] uppercase leading-none">
            {isPlaying ? "BATTLEFIELD" : "SOUNDTRACK"}
          </span>
          <span className="text-[7.5px] font-sans tracking-wider text-[#d8a856]/80 uppercase mt-0.5 leading-none">
            {isPlaying ? "PLAYING" : "MUTED"}
          </span>
        </div>
      </button>
    </div>
  )
}
