/**
 * Sound utility for Visual Novel Tour dialogue effects.
 * Includes sound map per dialogue phase, volume control, and graceful error handling.
 */

const audioCache = new Map<string, HTMLAudioElement>()

function playSound(path: string, volume: number): void {
  if (typeof window === 'undefined') return

  try {
    let audio = audioCache.get(path)
    if (!audio) {
      audio = new Audio(path)
      audio.preload = 'auto'
      audioCache.set(path, audio)
    }

    audio.volume = Math.max(0, Math.min(1, volume))
    audio.currentTime = 0

    const playPromise = audio.play()
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        // Suppress browser autoplay restrictions silently
      })
    }
  } catch {
    // Ignore audio error gracefully
  }
}

/**
 * Sound mapping for each dialogue step (0-indexed: 0 = Phase 1, 12 = Phase 13)
 */
export const VN_STEP_SOUNDS: Record<number, { path: string; volume: number }> = {
  0: { path: '/sounds/vn/welcome1.mp3', volume: 0.4 }, // Phase 1: Sri Rama Welcome
  1: { path: '/sounds/vn/scrollopen2.mp3', volume: 0.35 }, // Phase 2: Mode Arena Tabs (Scroll Open)
  2: { path: '/sounds/vn/flag3.mp3', volume: 0.38 }, // Phase 3: Gelanggang Event Selector (Flag)
  3: { path: '/sounds/vn/vn_explain.wav', volume: 0.3 }, // Phase 4: Pusat Kendali Arena
  4: { path: '/sounds/vn/vn_compass.wav', volume: 0.32 }, // Phase 5: Sidebar Penyaring (Radar/Compass)
  5: { path: '/sounds/vn/vn_swift.wav', volume: 0.35 }, // Phase 6: Pencarian Secepat Kilat (Swift Slash)
  6: { path: '/sounds/vn/vn_unlock.wav', volume: 0.38 }, // Phase 7: Status Penaklukan (Shield/Unlock)
  7: { path: '/sounds/vn/vn_cyber.wav', volume: 0.32 }, // Phase 8: Fitur Khusus Cyber/Docker (Terminal Pulse)
  8: { path: '/sounds/vn/vn_danger.wav', volume: 0.4 }, // Phase 9: Tingkat Bahaya (Threat Horn)
  9: { path: '/sounds/vn/vn_clock.wav', volume: 0.3 }, // Phase 10: Pengurutan Waktu (Clock Tick)
  10: { path: '/sounds/vn/vn_grid.wav', volume: 0.35 }, // Phase 11: Formasi Tampilan Grid (Grid Snap)
  11: { path: '/sounds/vn/vn_impressed.wav', volume: 0.38 }, // Phase 12: Konfigurasi Lanjutan (Level Up Chime)
  12: { path: '/sounds/vn/sukuna-laugh-made-with-Voicemod.mp3', volume: 0.5 }, // Phase 13: Rahwana Boss Encounter
}

export function playVnStepSound(index: number, isRavana: boolean): void {
  if (isRavana) {
    playSound('/sounds/vn/sukuna-laugh-made-with-Voicemod.mp3', 0.5)
    return
  }

  const stepSound = VN_STEP_SOUNDS[index]
  if (stepSound) {
    playSound(stepSound.path, stepSound.volume)
  } else {
    // Default fallback
    playSound('/sounds/vn/vn_explain.wav', 0.28)
  }
}

export function playVnOpenSound(volume = 0.35): void {
  playSound('/sounds/vn/welcome1.mp3', volume)
}

export function playVnNextSound(volume = 0.28): void {
  playSound('/sounds/vn/vn_explain.wav', volume)
}

export function playVnRavanaSound(volume = 0.5): void {
  playSound('/sounds/vn/sukuna-laugh-made-with-Voicemod.mp3', volume)
}
