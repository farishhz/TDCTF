"use client"

import React, { useEffect, useRef } from "react"

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  life: number
  maxLife: number
  size: number
  wobblePhase: number
  wobbleFreq: number
  wobbleAmp: number
}

// 8 scripture coordinate points on the ancient manuscript scroll (from pinakactf source)
const SCRIPTURE_ANCHORS = [
  { xFrac: 0.22, yFrac: 0.22, baseCount: 5, scale: 22 },
  { xFrac: 0.46, yFrac: 0.15, baseCount: 4, scale: 22 },
  { xFrac: 0.62, yFrac: 0.30, baseCount: 6, scale: 26 },
  { xFrac: 0.32, yFrac: 0.48, baseCount: 5, scale: 24 },
  { xFrac: 0.55, yFrac: 0.55, baseCount: 6, scale: 24 },
  { xFrac: 0.20, yFrac: 0.68, baseCount: 5, scale: 22 },
  { xFrac: 0.68, yFrac: 0.60, baseCount: 5, scale: 22 },
  { xFrac: 0.40, yFrac: 0.80, baseCount: 4, scale: 20 },
]

// Pre-render radial glow sprites to canvas for maximum 60FPS performance
const SPRITE_SIZE = 64
const SPRITE_STEPS = 6
const COLOR_STOPS = [
  { t: 0, r: 255, g: 252, b: 240 },
  { t: 0.4, r: 255, g: 215, b: 120 },
  { t: 0.7, r: 247, g: 180, b: 70 },
  { t: 1.0, r: 212, g: 140, b: 40 },
]

function getInterpolatedColor(norm: number) {
  let c1 = COLOR_STOPS[0]
  let c2 = COLOR_STOPS[COLOR_STOPS.length - 1]
  for (let i = 0; i < COLOR_STOPS.length - 1; i++) {
    if (norm >= COLOR_STOPS[i].t && norm <= COLOR_STOPS[i + 1].t) {
      c1 = COLOR_STOPS[i]
      c2 = COLOR_STOPS[i + 1]
      break
    }
  }
  const span = c2.t - c1.t || 1
  const ratio = (norm - c1.t) / span
  const r = Math.round(c1.r + (c2.r - c1.r) * ratio)
  const g = Math.round(c1.g + (c2.g - c1.g) * ratio)
  const b = Math.round(c1.b + (c2.b - c1.b) * ratio)
  return `${r},${g},${b}`
}

function createGlowSprite(step: number): HTMLCanvasElement | null {
  if (typeof document === "undefined") return null
  const canvas = document.createElement("canvas")
  canvas.width = SPRITE_SIZE
  canvas.height = SPRITE_SIZE
  const ctx = canvas.getContext("2d")
  if (!ctx) return null

  const center = SPRITE_SIZE / 2
  const rgb = getInterpolatedColor(step / (SPRITE_STEPS - 1))
  const grad = ctx.createRadialGradient(center, center, 0, center, center, center)
  grad.addColorStop(0, `rgba(${rgb},1)`)
  grad.addColorStop(0.25, `rgba(${rgb},0.85)`)
  grad.addColorStop(0.55, `rgba(${rgb},0.35)`)
  grad.addColorStop(1, `rgba(${rgb},0)`)

  ctx.fillStyle = grad
  ctx.fillRect(0, 0, SPRITE_SIZE, SPRITE_SIZE)
  return canvas
}

export default function AboutShimmer() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const isVisibleRef = useRef(false)
  const animFrameRef = useRef<number | null>(null)
  const spritesRef = useRef<HTMLCanvasElement[]>([])

  useEffect(() => {
    // Generate sprites once
    if (spritesRef.current.length === 0) {
      for (let s = 0; s < SPRITE_STEPS; s++) {
        const sprite = createGlowSprite(s)
        if (sprite) spritesRef.current.push(sprite)
      }
    }

    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d", { alpha: true })
    if (!ctx) return

    let width = 0
    let height = 0
    let dpr = 1

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = canvas.clientWidth
      height = canvas.clientHeight
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()
    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(canvas)

    // Setup particle pools for each scripture anchor
    interface Emitter {
      anchorX: number
      anchorY: number
      targetCount: number
      scale: number
      particles: Particle[]
      spawnAcc: number
    }

    const emitters: Emitter[] = SCRIPTURE_ANCHORS.map((a) => ({
      anchorX: a.xFrac,
      anchorY: a.yFrac,
      targetCount: a.baseCount,
      scale: a.scale,
      particles: [],
      spawnAcc: 0,
    }))

    const rand = (min: number, max: number) => min + Math.random() * (max - min)

    const spawnParticle = (em: Emitter): Particle => {
      const ax = em.anchorX * width
      const ay = em.anchorY * height
      const s = em.scale * (width / 500)
      return {
        x: ax + rand(-1, 1) * s,
        y: ay + rand(-1, 1) * (s * 0.55),
        vx: rand(-3.5, 3.5),
        vy: rand(-5.5, -1.5),
        life: 0,
        maxLife: rand(2.0, 3.8),
        size: rand(2.2, 4.5) * (em.scale / 20),
        wobblePhase: rand(0, Math.PI * 2),
        wobbleFreq: rand(1.6, 3.4),
        wobbleAmp: rand(5, 14),
      }
    }

    let lastTime = performance.now()

    const loop = (now: number) => {
      if (!isVisibleRef.current) {
        animFrameRef.current = null
        return
      }

      const dt = Math.min(0.05, (now - lastTime) / 1000)
      lastTime = now

      ctx.clearRect(0, 0, width, height)
      ctx.globalCompositeOperation = "lighter"

      const sprites = spritesRef.current

      emitters.forEach((em) => {
        // Spawning
        em.spawnAcc += 1.8 * dt
        while (em.spawnAcc >= 1 && em.particles.length < em.targetCount) {
          em.particles.push(spawnParticle(em))
          em.spawnAcc -= 1
        }

        // Updating & Rendering
        for (let i = em.particles.length - 1; i >= 0; i--) {
          const p = em.particles[i]
          p.life += dt
          if (p.life >= p.maxLife) {
            em.particles.splice(i, 1)
            continue
          }

          const normLife = p.life / p.maxLife
          const timeSec = now / 1000
          const wobble = Math.sin(timeSec * p.wobbleFreq + p.wobblePhase) * p.wobbleAmp * dt
          p.x += p.vx * dt + wobble
          p.y += p.vy * dt
          p.vy *= 0.985

          // Pulsing breathe effect matching pinakactf
          const pulse = (0.45 + 0.55 * Math.abs(Math.sin(p.wobblePhase + now / 380))) * (1 - normLife)
          const alpha = Math.max(0, Math.min(1, pulse * 1.25))

          // Sprite index based on life
          const spriteIdx = Math.min(SPRITE_STEPS - 1, Math.max(0, Math.floor(normLife * SPRITE_STEPS)))
          const sprite = sprites[spriteIdx]
          if (sprite) {
            const drawSize = p.size * 2 * (1 + Math.sin(normLife * Math.PI) * 0.4)
            ctx.globalAlpha = alpha
            ctx.drawImage(sprite, p.x - drawSize / 2, p.y - drawSize / 2, drawSize, drawSize)
          }
        }
      })

      ctx.globalAlpha = 1
      ctx.globalCompositeOperation = "source-over"

      animFrameRef.current = requestAnimationFrame(loop)
    }

    // IntersectionObserver to only run when visible on screen
    const observer = new IntersectionObserver(
      ([entry]) => {
        const visible = entry.isIntersecting && document.visibilityState === "visible"
        if (visible !== isVisibleRef.current) {
          isVisibleRef.current = visible
          if (visible && animFrameRef.current === null) {
            lastTime = performance.now()
            animFrameRef.current = requestAnimationFrame(loop)
          }
        }
      },
      { threshold: 0.05, rootMargin: "20% 0px" }
    )

    observer.observe(canvas)

    return () => {
      observer.disconnect()
      resizeObserver.disconnect()
      if (animFrameRef.current !== null) {
        cancelAnimationFrame(animFrameRef.current)
      }
    }
  }, [])

  return (
    <>
      {/* Dynamic Golden Rune Sparkle Canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 h-full w-full"
        style={{ mixBlendMode: "screen" }}
      />

      {/* Radiant Light Flare & Sweep Beam across the manuscript scroll */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 overflow-hidden"
      >
        {/* Soft Golden Ambient Corona */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 48% 42%, rgba(255,214,130,0.18) 0%, rgba(212,166,86,0.08) 45%, transparent 75%)",
            mixBlendMode: "screen",
            animation: "tdctfCoronaBreathe 6s ease-in-out infinite alternate",
          }}
        />

        {/* Diagonal Light Beam Shimmer across the scroll */}
        <div
          className="tdctf-scroll-light-sweep absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(115deg, transparent 20%, rgba(255,245,210,0.03) 38%, rgba(255,225,140,0.22) 50%, rgba(255,245,210,0.03) 62%, transparent 80%)",
            transform: "translateX(-150%)",
            mixBlendMode: "screen",
          }}
        />
      </div>

      <style jsx>{`
        @keyframes tdctfCoronaBreathe {
          0% {
            opacity: 0.65;
            transform: scale(0.96);
          }
          100% {
            opacity: 1;
            transform: scale(1.04);
          }
        }
        .tdctf-scroll-light-sweep {
          animation: tdctfLightSweep 8s ease-in-out infinite;
        }
        @keyframes tdctfLightSweep {
          0% {
            transform: translateX(-160%) skewX(-15deg);
            opacity: 0;
          }
          15% {
            opacity: 1;
          }
          35% {
            transform: translateX(160%) skewX(-15deg);
            opacity: 0;
          }
          100% {
            transform: translateX(160%) skewX(-15deg);
            opacity: 0;
          }
        }
      `}</style>
    </>
  )
}
