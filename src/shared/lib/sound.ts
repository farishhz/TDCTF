/**
 * Sound utility for UI audio feedback with built-in anti-spam & cooldown protection.
 */

let headshotAudio: HTMLAudioElement | null = null
let lastPlayTimestamp = 0

// Cooldown period in milliseconds to prevent audio spamming and distortion
const HEADSHOT_COOLDOWN_MS = 600

/**
 * Plays the Battlefield 1 headshot sound effect with anti-spam throttle.
 * If called multiple times within HEADSHOT_COOLDOWN_MS, redundant triggers are safely ignored.
 *
 * @param volume Optional volume level between 0 and 1 (defaults to 0.45)
 */
export function playHeadshotSound(volume = 0.45): void {
  if (typeof window === "undefined") return

  const now = Date.now()
  if (now - lastPlayTimestamp < HEADSHOT_COOLDOWN_MS) {
    // Throttled: ignore spam clicks
    return
  }

  try {
    if (!headshotAudio) {
      headshotAudio = new Audio("/sounds/battlefield-1-headshot-sound-effect.mp3")
      headshotAudio.preload = "auto"
    }

    headshotAudio.volume = Math.max(0, Math.min(1, volume))
    headshotAudio.currentTime = 0
    lastPlayTimestamp = now

    const playPromise = headshotAudio.play()
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        // Suppress browser autoplay / interruption errors silently
      })
    }
  } catch {
    // Graceful fallback if audio is not supported in environment
  }
}

/**
 * Triggers an audio ducking event to smoothly lower background soundtrack volume
 * when a foreground sound effect or notification chime plays, preventing sound collision.
 *
 * @param durationMs Duration in ms before restoring full volume (default 2800ms)
 */
export function triggerAudioDuck(durationMs = 2800): void {
  if (typeof window === "undefined") return
  window.dispatchEvent(
    new CustomEvent("tdctf-audio-duck", {
      detail: { durationMs },
    })
  )
}
