"use client"

import React, { useEffect, useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import { useAuth } from "@/shared/contexts/AuthContext"
import { playHeadshotSound } from "@/shared/lib/sound"
import { useArenaTransition } from "@/shared/components/ArenaTransition"

/**
 * PinakaStage — exact 1:1 clone of pinakactf.com hero+duel stage.
 *
 * Architecture (from scraped CSS):
 *   ._wrapper_1uai7_1  → relative, height: 200vh
 *   ._stage_1uai7_9    → sticky top:0, height: 100svh, overflow: hidden
 *     ._duel_1uai7_16  → absolute inset-0, z-index: 1  (duel scene, behind)
 *     ._hero_1uai7_15  → absolute inset-0, z-index: 2  (hero, fades out on scroll)
 *       ._brand_1uai7_31 → absolute inset-0, z:1       (emblem + CTA)
 *       ._ram_1uai7_45   → absolute, right/bottom, z:2  (slides up on scroll)
 *       ._cueWrap_1uai7_65 → scroll cue, z:3
 *   ._sceneBox_1uai7_110 → absolute bottom:0, 48.2vw h, scale-origin 50% 100%
 *   ._copy_1uai7_135     → absolute z:3, visibility:hidden until scroll p>0.3
 */
export default function PinakaStage() {
  const { user } = useAuth()
  const { enterArena, transitionTo } = useArenaTransition()
  const wrapperRef = useRef<HTMLDivElement>(null)
  const heroRef = useRef<HTMLDivElement>(null)
  const brandRef = useRef<HTMLDivElement>(null)
  const ramRef = useRef<HTMLImageElement>(null)
  const scrollCueRef = useRef<HTMLDivElement>(null)
  const duelRef = useRef<HTMLDivElement>(null)
  const sceneBoxRef = useRef<HTMLDivElement>(null)
  const copyRef = useRef<HTMLDivElement>(null)
  const scrimRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const wrapper = wrapperRef.current
    const hero = heroRef.current
    const brand = brandRef.current
    const ram = ramRef.current
    const scrollCue = scrollCueRef.current
    const duel = duelRef.current
    const sceneBox = sceneBoxRef.current
    const copy = copyRef.current
    const scrim = scrimRef.current
    if (!wrapper || !hero || !ram || !sceneBox || !copy || !duel) return

    let ticking = false

    const progressBetween = (val: number, start: number, end: number) => {
      if (val <= start) return 0
      if (val >= end) return 1
      return (val - start) / (end - start)
    }

    // Easing helpers matching GSAP power1 and power2
    const easeQuadIn = (t: number) => t * t
    const easeQuadOut = (t: number) => t * (2 - t)

    const update = () => {
      ticking = false
      const rect = wrapper.getBoundingClientRect()
      const vh = window.innerHeight
      // Pinned duration matches pinakactf.com (3.6 * innerHeight)
      const maxScroll = vh * 3.6
      const scrolled = -rect.top
      const p = Math.max(0, Math.min(1, scrolled / maxScroll))

      // 1. CUE ("DESCEND"): pinakactf [0.3, 1.2] in 10 units -> [0.03, 0.12]
      if (scrollCue) {
        const tCue = progressBetween(p, 0.03, 0.12)
        const cueOpacity = Math.max(0, 1 - tCue)
        const cueY = -tCue * 40
        scrollCue.style.opacity = String(cueOpacity)
        scrollCue.style.transform = `translateY(${cueY}px)`
        scrollCue.style.visibility = cueOpacity <= 0 ? "hidden" : "visible"
      }

      // 2. RAM ARCHER: pinakactf ramOut [0.8, 3.4] -> [0.08, 0.34], ramFade [2.2, 3.4] -> [0.22, 0.34]
      // xPercent moves 0% -> 130% to the right with power2.in, fades out
      const tRamMove = progressBetween(p, 0.08, 0.34)
      const tRamFade = progressBetween(p, 0.22, 0.34)
      const ramXPercent = easeQuadIn(tRamMove) * 130
      const ramOpacity = Math.max(0, 1 - easeQuadIn(tRamFade))
      ram.style.transform = `translateX(${ramXPercent}%)`
      ram.style.opacity = String(ramOpacity)
      ram.style.visibility = ramOpacity <= 0 ? "hidden" : "visible"

      // 3. BRAND (Emblem + CTA Buttons): pinakactf brand [1.2, 3.6] -> [0.12, 0.36]
      // y moves 0 -> -vh * 0.35 with power1.in, autoAlpha: 1 -> 0
      if (brand) {
        const tBrand = progressBetween(p, 0.12, 0.36)
        const brandY = -easeQuadIn(tBrand) * (vh * 0.35)
        const brandOpacity = Math.max(0, 1 - easeQuadIn(tBrand))
        brand.style.transform = `translateY(${brandY}px)`
        brand.style.opacity = String(brandOpacity)
        brand.style.visibility = brandOpacity <= 0 ? "hidden" : "visible"
        brand.style.pointerEvents = brandOpacity < 0.3 ? "none" : "auto"
      }

      // Base hero layer pointer events
      hero.style.pointerEvents = p > 0.36 ? "none" : "auto"

      // 4. DUEL: pinakactf duel [3.4, 7.4] -> [0.34, 0.74], duelFadeIn [3.4, 5.4] -> [0.34, 0.54], duelOut [8.8, 10.0] -> [0.88, 1.0]
      // yPercent: 100% -> 0% (rises from bottom), scale: 1.08 -> 1.0 with power2.out
      // duel stays FULLY VISIBLE at 100% opacity between p=0.54 and p=0.88!
      // duelOut dims gently to 0.75 (does NOT vanish!)
      const tDuelRise = progressBetween(p, 0.34, 0.74)
      const tDuelFadeIn = progressBetween(p, 0.34, 0.54)
      const tDuelOut = progressBetween(p, 0.88, 1.0)

      const duelYPercent = (1 - easeQuadOut(tDuelRise)) * 100
      const duelScale = 1.08 - easeQuadOut(tDuelRise) * 0.08

      let duelOpacity = 0
      if (p < 0.34) {
        duelOpacity = 0
      } else if (p <= 0.54) {
        duelOpacity = easeQuadOut(tDuelFadeIn)
      } else if (p <= 0.88) {
        duelOpacity = 1.0 // Pinned and fully visible across generous scroll distance!
      } else {
        duelOpacity = 1.0 - easeQuadIn(tDuelOut) * 0.25 // dims softly to 0.75, does NOT vanish!
      }

      duel.style.transform = `translateY(${duelYPercent}%)`
      duel.style.opacity = String(duelOpacity)
      duel.style.visibility = duelOpacity <= 0 ? "hidden" : "visible"

      if (sceneBox) {
        sceneBox.style.transform = `scale(${duelScale})`
      }

      // 5. COPY ("TEN HEADS · ONE ARROW"): pinakactf copy [6.8, 8.6] -> [0.68, 0.86], copyOut [9.2, 10.0] -> [0.92, 1.0]
      const isMobile = window.innerWidth < vh
      const startY = isMobile ? 24 : 40
      const tCopyIn = progressBetween(p, 0.68, 0.86)
      const tCopyOut = progressBetween(p, 0.92, 1.0)

      let copyOpacity = 0
      let copyY = startY

      if (p < 0.68) {
        copyOpacity = 0
        copyY = startY
      } else if (p <= 0.92) {
        copyOpacity = easeQuadOut(tCopyIn)
        copyY = (1 - easeQuadOut(tCopyIn)) * startY
      } else {
        copyOpacity = Math.max(0, 1 - easeQuadIn(tCopyOut))
        copyY = -easeQuadIn(tCopyOut) * 24
      }

      copy.style.opacity = String(copyOpacity)
      copy.style.transform = `translate(-50%, ${copyY}px)`
      copy.style.visibility = copyOpacity <= 0 ? "hidden" : "visible"

      // 6. SCRIM: pinakactf scrimIn [3.4, 6.0] -> 0.10 to 0.40, scrimOut [8.8, 10.0] -> 0.40 to 0.90
      if (scrim) {
        let scrimOp = 0.10
        if (p >= 0.34 && p <= 0.60) {
          const tScrimIn = progressBetween(p, 0.34, 0.60)
          scrimOp = 0.10 + tScrimIn * 0.30
        } else if (p > 0.60 && p < 0.88) {
          scrimOp = 0.40
        } else if (p >= 0.88) {
          const tScrimOut = progressBetween(p, 0.88, 1.0)
          scrimOp = 0.40 + tScrimOut * 0.50
        }
        scrim.style.opacity = String(scrimOp)
      }
    }

    const requestTick = () => {
      if (!ticking) {
        ticking = true
        requestAnimationFrame(update)
      }
    }

    window.addEventListener("scroll", requestTick, { passive: true })
    window.addEventListener("resize", requestTick, { passive: true })
    update()
    return () => {
      window.removeEventListener("scroll", requestTick)
      window.removeEventListener("resize", requestTick)
    }
  }, [])

  return (
    <>
      {/* ================================================================ */}
      {/* WRAPPER: height=460vh gives exact 3.6vh scroll budget like pinaka */}
      {/* ================================================================ */}
      <div ref={wrapperRef} style={{ position: "relative", height: "460vh" }}>

        {/* ============================================================== */}
        {/* STICKY STAGE: pins for 100vh during the entire scroll          */}
        {/* ============================================================== */}
        <div
          style={{
            position: "sticky",
            top: 0,
            width: "100%",
            height: "100vh",
            overflow: "hidden",
          }}
        >
          {/* ——— FIXED BACKGROUND ——— */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              zIndex: 0,
              background: "#060402",
              pointerEvents: "none",
            }}
          >
            <Image
              src="/assets/baclgroundchen.png"
              alt="TDCTF Realm"
              fill
              priority
              quality={95}
              style={{ objectFit: "cover", objectPosition: "62% 70%" }}
            />
            {/* subtle luminosity scrim */}
            <div
              ref={scrimRef}
              style={{
                position: "absolute",
                inset: 0,
                background:
                  "linear-gradient(180deg,#060402e0,#060402cc 60%,#060402e6)",
                opacity: 0.1,
                willChange: "opacity",
              }}
            />
          </div>

          {/* ——— DUEL LAYER (z-index: 1, behind hero, ref={duelRef}) ——— */}
          <div
            ref={duelRef}
            style={{
              position: "absolute",
              inset: 0,
              zIndex: 1,
              pointerEvents: "none",
              opacity: 0,
              transform: "translateY(100%)",
              willChange: "transform, opacity",
            }}
          >
            {/* SCENE BOX: duel illustration spans 100% full screen width */}
            <div
              ref={sceneBoxRef}
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                bottom: 0,
                width: "100%",
                height: "100%",
                transformOrigin: "50% 100%",
                transform: "scale(1.08)",
                willChange: "transform",
                display: "flex",
                alignItems: "flex-end",
                justifyContent: "center",
                pointerEvents: "none",
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/assets/intro-duel-1200-DheBpw2R.webp"
                alt="Rama draws the Pinaka bow against Ravana"
                style={{
                  width: "100%",
                  minWidth: "100vw",
                  height: "clamp(420px, 49vw, 92vh)",
                  objectFit: "cover",
                  objectPosition: "50% 100%",
                  display: "block",
                  filter: "drop-shadow(0 0 50px rgba(255,100,40,0.4)) brightness(1.05)",
                  WebkitMaskImage:
                    "linear-gradient(180deg,#000 0%,#000 94%,transparent 100%)",
                  maskImage:
                    "linear-gradient(180deg,#000 0%,#000 94%,transparent 100%)",
                }}
              />
            </div>

            {/* COPY: text reveals mid-scroll */}
            <div
              ref={copyRef}
              style={{
                position: "absolute",
                left: "50%",
                top: "max(124px, 14svh)",
                zIndex: 3,
                width: "min(30vw, 460px)",
                textAlign: "center",
                visibility: "hidden",
                opacity: 0,
                transform: "translate(-50%, 30px)",
              }}
            >
              {/* backdrop */}
              <div
                style={{
                  position: "absolute",
                  top: -56,
                  right: -90,
                  bottom: -56,
                  left: -90,
                  zIndex: -1,
                  background:
                    "radial-gradient(ellipse at center, rgba(6,4,2,0.88) 0%, rgba(6,4,2,0.66) 50%, transparent 76%)",
                  pointerEvents: "none",
                }}
              />
              <p
                style={{
                  margin: "0 0 14px",
                  fontFamily: "'Cinzel', serif",
                  fontSize: "clamp(13px,min(1.05vw,2.1svh),18px)",
                  fontWeight: 600,
                  letterSpacing: "0.26em",
                  color: "#ffd98a",
                  textShadow: "0 1px 3px rgba(6,4,2,1),0 0 14px rgba(6,4,2,0.95)",
                }}
              >
                {"// TEN HEADS · ONE ARROW"}
              </p>
              <p
                style={{
                  margin: "0 0 14px",
                  fontFamily: "'Cinzel', serif",
                  fontWeight: 700,
                  fontSize: "clamp(24px,min(2.6vw,4.8svh),48px)",
                  lineHeight: 1.2,
                  color: "#ffe6ad",
                  textShadow:
                    "0 2px 4px rgba(6,4,2,1),0 0 22px rgba(6,4,2,0.95),0 0 2px rgba(255,190,90,0.5)",
                }}
              >
                EVERY SYSTEM HAS A TEN-HEADED PROBLEM.
              </p>
              <p
                style={{
                  margin: 0,
                  fontFamily: "'EB Garamond', serif",
                  fontWeight: 500,
                  fontSize: "clamp(16px,min(1.3vw,2.5svh),24px)",
                  lineHeight: 1.5,
                  color: "#fff7e8",
                  textShadow: "0 1px 3px rgba(6,4,2,1),0 0 16px rgba(6,4,2,0.95)",
                }}
              >
                &ldquo;Cut one head and another answers. Find the weak point, not the loudest one.&rdquo;
              </p>
            </div>
          </div>

          {/* ——— HERO LAYER (z-index: 2, fades out on scroll) ——— */}
          <div
            ref={heroRef}
            style={{
              position: "absolute",
              inset: 0,
              zIndex: 2,
            }}
          >
            {/* BRAND/CTA CONTENT (pointer-events none base, buttons auto) */}
            <div style={{ position: "absolute", inset: 0, zIndex: 1, pointerEvents: "none" }}>

              {/* Radial glow behind emblem */}
              <div
                style={{
                  position: "absolute",
                  top: "50%",
                  left: "50%",
                  transform: "translate(-50%, -50%)",
                  width: "min(700px, 85vw)",
                  height: "min(700px, 85vw)",
                  background:
                    "radial-gradient(circle, rgba(216,168,86,0.22) 0%, rgba(142,81,32,0.10) 45%, transparent 72%)",
                  filter: "blur(60px)",
                  pointerEvents: "none",
                }}
              />

              {/* Vignette overlays */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background:
                    "linear-gradient(180deg, rgba(6,4,2,0.5) 0%, transparent 30%, transparent 60%, rgba(6,4,2,0.88) 100%)",
                  pointerEvents: "none",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background:
                    "radial-gradient(ellipse at center, transparent 28%, rgba(6,4,2,0.45) 75%, #060402 100%)",
                  pointerEvents: "none",
                }}
              />

              {/* CENTER CONTENT: Emblem + Buttons (ref={brandRef} for smooth upward scroll exit) */}
              <div
                ref={brandRef}
                style={{
                  position: "absolute",
                  inset: 0,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "clamp(4px, 1.2vh, 16px)",
                  paddingBottom: "6vh",
                  paddingTop: "120px",
                  pointerEvents: "none",
                  willChange: "transform, opacity",
                }}
              >
                {/* EMBLEM */}
                <div
                  style={{
                    width: "clamp(200px,min(26vw,56vh),420px)",
                    pointerEvents: "none",
                  }}
                >
                  <Image
                    src="/assets/TDCTFIntro.webp"
                    alt="TDCTF Emblem"
                    width={420}
                    height={420}
                    priority
                    style={{
                      width: "100%",
                      height: "auto",
                      display: "block",
                      filter:
                        "drop-shadow(0 0 22px rgba(255,176,84,0.4)) drop-shadow(0 0 46px rgba(255,140,60,0.22))",
                      animation: "tdctfEmblemGlow 5s ease-in-out infinite",
                    }}
                  />
                </div>

                {/* CTA BUTTONS (pointer-events: auto) */}
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: "clamp(4px, 1.2vh, 12px)",
                    pointerEvents: "auto",
                  }}
                >
                  {user ? (
                    <a
                      href="/challenges"
                      onClick={(e) => {
                        e.preventDefault()
                        enterArena("/challenges")
                      }}
                      role="button"
                      tabIndex={0}
                      style={{
                        display: "block",
                        width: "clamp(190px,24vw,380px)",
                        cursor: "pointer",
                        transition: "transform 0.2s ease, filter 0.2s ease",
                        filter: "drop-shadow(0 6px 18px rgba(0,0,0,0.5))",
                      }}
                      onMouseEnter={(e) => {
                        const el = e.currentTarget as HTMLAnchorElement
                        el.style.transform = "translateY(-2px) scale(1.03)"
                        el.style.filter =
                          "drop-shadow(0 6px 18px rgba(0,0,0,0.5)) drop-shadow(0 0 20px rgba(255,176,84,0.45))"
                      }}
                      onMouseLeave={(e) => {
                        const el = e.currentTarget as HTMLAnchorElement
                        el.style.transform = ""
                        el.style.filter = "drop-shadow(0 6px 18px rgba(0,0,0,0.5))"
                      }}
                    >
                      <Image
                        src="/assets/enterarenaCTA.webp"
                        alt="Enter Arena"
                        width={380}
                        height={100}
                        style={{ width: "100%", height: "auto", display: "block" }}
                      />
                    </a>
                  ) : (
                    <>
                      <a
                        href="/register"
                        onClick={(e) => {
                          e.preventDefault()
                          transitionTo("/register")
                        }}
                        role="button"
                        tabIndex={0}
                        style={{
                          display: "block",
                          width: "clamp(190px,24vw,380px)",
                          cursor: "pointer",
                          transition: "transform 0.2s ease, filter 0.2s ease",
                          filter: "drop-shadow(0 6px 18px rgba(0,0,0,0.5))",
                        }}
                        onMouseEnter={(e) => {
                          const el = e.currentTarget as HTMLAnchorElement
                          el.style.transform = "translateY(-2px) scale(1.03)"
                          el.style.filter =
                            "drop-shadow(0 6px 18px rgba(0,0,0,0.5)) drop-shadow(0 0 20px rgba(255,176,84,0.45))"
                        }}
                        onMouseLeave={(e) => {
                          const el = e.currentTarget as HTMLAnchorElement
                          el.style.transform = ""
                          el.style.filter = "drop-shadow(0 6px 18px rgba(0,0,0,0.5))"
                        }}
                      >
                        <Image
                          src="/assets/register-cta-CIipNSlN.webp"
                          alt="Register Now"
                          width={380}
                          height={100}
                          priority
                          style={{ width: "100%", height: "auto", display: "block" }}
                        />
                      </a>
                      <a
                        href="/login"
                        onClick={(e) => {
                          e.preventDefault()
                          transitionTo("/login")
                        }}
                        role="button"
                        tabIndex={0}
                        style={{
                          display: "block",
                          width: "clamp(150px,18vw,290px)",
                          cursor: "pointer",
                          transition: "transform 0.2s ease, filter 0.2s ease",
                          filter: "drop-shadow(0 6px 18px rgba(0,0,0,0.5))",
                        }}
                        onMouseEnter={(e) => {
                          const el = e.currentTarget as HTMLAnchorElement
                          el.style.transform = "translateY(-2px) scale(1.03)"
                          el.style.filter =
                            "drop-shadow(0 6px 18px rgba(0,0,0,0.5)) drop-shadow(0 0 20px rgba(255,176,84,0.45))"
                        }}
                        onMouseLeave={(e) => {
                          const el = e.currentTarget as HTMLAnchorElement
                          el.style.transform = ""
                          el.style.filter = "drop-shadow(0 6px 18px rgba(0,0,0,0.5))"
                        }}
                      >
                        <Image
                          src="/assets/loginCTA.webp"
                          alt="Login"
                          width={290}
                          height={80}
                          priority
                          style={{ width: "100%", height: "auto", display: "block" }}
                        />
                      </a>
                    </>
                  )}
                </div>
              </div>

              {/* RAM ARCHER (._ram_1uai7_45) */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                ref={ramRef}
                src="/assets/intro-ram-640-_D78Fetc.webp"
                alt="Archer"
                style={{
                  position: "absolute",
                  right: "-1.5vw",
                  bottom: "-1.5vh",
                  width: "clamp(200px,25vw,460px)",
                  height: "auto",
                  zIndex: 2,
                  willChange: "transform, opacity",
                  filter: "drop-shadow(0 0 28px rgba(255,150,60,0.2))",
                  pointerEvents: "none",
                }}
              />

              {/* SCROLL CUE (._cueWrap + ._scrollCue) */}
              <div
                ref={scrollCueRef}
                style={{
                  position: "absolute",
                  left: 0,
                  right: 0,
                  bottom: 28,
                  zIndex: 3,
                  display: "flex",
                  justifyContent: "center",
                  pointerEvents: "none",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 8,
                    color: "#d8a856",
                    fontFamily: "'Cinzel', serif",
                    fontSize: 17,
                    letterSpacing: "0.32em",
                    textTransform: "uppercase",
                    textShadow:
                      "0 1px 10px rgba(6,4,2,0.95),0 0 3px rgba(6,4,2,0.9)",
                    opacity: 0.9,
                    animation: "tdctfDriftDown 2.4s ease-in-out infinite",
                  }}
                >
                  <span>DESCEND</span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 10 18"
                    style={{ width: 14, height: 20 }}
                  >
                    <path
                      d="M5 0 V14 M1 9 L5 15 L9 9"
                      stroke="#d8a856"
                      strokeWidth="1.5"
                      fill="none"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
