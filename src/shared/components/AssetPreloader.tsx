'use client'

import { useEffect } from 'react'

const CRITICAL_ASSETS = [
  // Solve & Event Notification Frames
  '/assets/notifikasi/notifsolvenormal.webp',
  '/assets/notifikasi/notiffirstblood.png',
  '/assets/notifikasi/hint.webp',
  '/assets/notifikasi/info.webp',
  '/assets/notifikasi/info_challenges.webp',
  '/assets/notifikasi/info_platform.webp',
  '/assets/notifikasi/warning.webp',
  // Emblems & Watermarks
  '/assets/wheel-emblem-Ck8lZNVB.webp',
  // Dialog & Modal Characters
  '/assets/dialogchar/rama_focused.webp',
  '/assets/dialogchar/rama_impressed.webp',
  '/assets/dialogchar/ravana_boss.webp',
]


const CRITICAL_SOUNDS = [
  '/sounds/notif_solves.mp3',
  '/sounds/first-blood.mp3',
]

export default function AssetPreloader() {
  useEffect(() => {
    // Run during browser idle time so it doesn't compete with initial page load
    const preload = () => {
      // 1. Preload images
      CRITICAL_ASSETS.forEach((src) => {
        const img = new Image()
        img.src = src
      })

      // 2. Prewarm audio
      CRITICAL_SOUNDS.forEach((src) => {
        try {
          const audio = new Audio()
          audio.preload = 'auto'
          audio.src = src
        } catch {}
      })
    }

    if (typeof window !== 'undefined') {
      if ('requestIdleCallback' in window) {
        const handle = (window as any).requestIdleCallback(preload, { timeout: 1500 })
        return () => (window as any).cancelIdleCallback(handle)
      } else {
        const timer = setTimeout(preload, 1000)
        return () => clearTimeout(timer)
      }
    }
  }, [])

  return null
}
