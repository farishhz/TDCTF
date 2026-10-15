"use client"

import React, { useEffect, useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import { useAuth } from "@/shared/contexts/AuthContext"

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
  const wrapperRef = useRef<HTMLDivElement>(null)
  const heroRef = useRef<HTMLDivElement>(null)
  const brandRef = useRef<HTMLDivElement>(null)
  const ramRef = useRef<HTMLImageElement>(null)
  const scrollCueRef = useRef<HTMLDivElement>(null)
  const duelRef = useRef<HTMLDivElement>(null)
  const sceneBoxRef = useRef<HTMLDivElement>(null)
  const copyRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const wrapper = wrapperRef.current
    const hero = heroRef.current
    const brand = brandRef.current
    const ram = ramRef.current
    const scrollCue = scrollCueRef.current
    const duel = duelRef.current
    const sceneBox = sceneBoxRef.current
    const copy = copyRef.current
    if (!wrapper || !hero || !ram || !sceneBox || !copy) return

    const update = () => {
      const rect = wrapper.getBoundingClientRect()
      const vh = window.innerHeight
      // scrolled = how far past the wrapper top (0 at start, vh at end)
      const scrolled = -rect.top
      const p = Math.max(0, Math.min(1, scrolled / vh))

      // HERO: base pointer events
      hero.style.pointerEvents = p > 0.6 ? "none" : "auto"

      // BRAND (Logo TDCTFIntro + Register / Enter Arena / Login Buttons):
      // Smoothly rises UPWARDS (-translateY) and fades out with cubic ease
      if (brand) {
        const brandY = -p * 180 // moves upwards into sky
        const brandFadeProgress = Math.min(1, p * 1.45)
        const brandOpacity = Math.max(0, 1 - Math.pow(brandFadeProgress, 1.35))
        brand.style.transform = `translateY(${brandY}px)`
        brand.style.opacity = String(brandOpacity)
        brand.style.pointerEvents = p > 0.45 ? "none" : "auto"
      }

      // RAM ARCHER (intro-ram-640-_D78Fetc.webp):
      // Glides smoothly to the RIGHT (positive X), stays visible longer, smooth easing
      const ramX = Math.pow(p, 0.95) * 240 // moves to the RIGHT smoothly
      const ramY = -Math.pow(p, 1.1) * 20  // gentle natural float
      const ramFadeProgress = Math.min(1, p * 1.05)
      const ramOpacity = Math.max(0, 1 - Math.pow(ramFadeProgress, 1.7))
      ram.style.transform = `translate(${ramX}px, ${ramY}px)`
      ram.style.opacity = String(ramOpacity)

      // SCROLL CUE: slides up and fades
      if (scrollCue) {
        const cueY = -p * 60
        const cueOpacity = Math.max(0, 1 - p * 3.5)
        scrollCue.style.transform = `translateY(${cueY}px)`
        scrollCue.style.opacity = String(cueOpacity)
      }

      // DUEL LAYER: starts hidden at p=0, smoothly rises and fades in on scroll
      if (duel) {
        if (p <= 0.04) {
          duel.style.opacity = "0"
          duel.style.transform = "translateY(50px)"
        } else {
          const dp = Math.min(1, (p - 0.04) / 0.45)
          const duelOpacity = Math.pow(dp, 1.25)
          const duelY = (1 - dp) * 50
          duel.style.opacity = String(duelOpacity)
          duel.style.transform = `translateY(${duelY}px)`
        }
      }

      // SCENE BOX: subtle settling scale from 1.04 down to 1.0 (never shrink below 1.0 so width is always full screen)
      const scale = Math.max(1, 1.04 - p * 0.04)
      sceneBox.style.transform = `scale(${scale})`

      // COPY: hidden until p > 0.3, then fades+slides in
      if (p > 0.3) {
        const cp = Math.min(1, (p - 0.3) / 0.4)
        copy.style.visibility = "visible"
        copy.style.opacity = String(cp)
        copy.style.transform = `translate(-50%, ${(1 - cp) * 30}px)`
      } else {
        copy.style.visibility = "hidden"
        copy.style.opacity = "0"
        copy.style.transform = "translate(-50%, 30px)"
      }
    }

    window.addEventListener("scroll", update, { passive: true })
    window.addEventListener("resize", update, { passive: true })
    update()
    return () => {
      window.removeEventListener("scroll", update)
      window.removeEventListener("resize", update)
    }
  }, [])

  return (
    <>
      {/* ================================================================ */}
      {/* WRAPPER: height=200vh gives us the scroll budget                 */}
      {/* ================================================================ */}
      <div ref={wrapperRef} style={{ position: "relative", height: "200vh" }}>

        {/* ============================================================== */}
        {/* STICKY STAGE: pins for 100svh during 200vh scroll              */}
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
              style={{
                position: "absolute",
                inset: 0,
                background:
                  "linear-gradient(180deg,#060402e0,#060402cc 60%,#060402e6)",
                opacity: 0.08,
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
                transform: "scale(1)",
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
                    <Link
                      href="/challenges"
                      style={{
                        display: "block",
                        width: "clamp(190px,24vw,380px)",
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
                    </Link>
                  ) : (
                    <>
                      <Link
                        href="/register"
                        style={{
                          display: "block",
                          width: "clamp(190px,24vw,380px)",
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
                      </Link>
                      <Link
                        href="/login"
                        style={{
                          display: "block",
                          width: "clamp(150px,18vw,290px)",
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
                      </Link>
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
