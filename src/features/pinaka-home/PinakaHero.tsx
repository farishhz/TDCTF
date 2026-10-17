"use client"

import React from "react"
import Link from "next/link"
import Image from "next/image"
import { motion } from "framer-motion"
import { ChevronDown, Sparkles } from "lucide-react"
import { useAuth } from "@/shared/contexts/AuthContext"
import { useArenaTransition } from "@/shared/components/ArenaTransition"

export default function PinakaHero() {
  const { user } = useAuth()
  const { enterArena, transitionTo } = useArenaTransition()

  return (
    <section
      id="home"
      className="relative w-full min-h-screen h-screen flex flex-col items-center justify-center overflow-hidden select-none"
    >
      {/* ========================================================= */}
      {/* BACKGROUND LAYERS (baclgroundchen.png + wheel-section-bg) */}
      {/* Full screen from top: 0 to bottom: 0, NO gap               */}
      {/* ========================================================= */}
      <div className="absolute inset-0 pointer-events-none z-0">
        {/* Base Fantasy Background (temples, sunset reflection, mountains, circuit lines) */}
        <div className="absolute inset-0">
          <Image
            src="/assets/baclgroundchen.png"
            alt="TDCTF Realm Background"
            fill
            priority
            quality={100}
            className="object-cover object-[62%_70%] sm:object-center select-none"
          />
        </div>

        {/* Secondary Texture: wheel-section-bg-C9zinTah.webp */}
        <div
          className="absolute inset-0 opacity-20 mix-blend-screen bg-repeat pointer-events-none"
          style={{
            backgroundImage: `url('/assets/wheel-section-bg-C9zinTah.webp')`,
            backgroundSize: "360px auto",
          }}
        />

        {/* Golden Radial Glow behind the central emblem */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] sm:w-[850px] h-[650px] sm:h-[850px] bg-[radial-gradient(circle,rgba(216,168,86,0.25)_0%,rgba(142,81,32,0.12)_45%,transparent_75%)] blur-3xl pointer-events-none" />

        {/* Vignette Scrim at Top and Bottom for Seamless Continuity */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#060402]/60 via-transparent to-[#060402]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(6,4,2,0.65)_85%,#060402_100%)]" />
      </div>

      {/* ========================================================= */}
      {/* HERO FOREGROUND (CENTER EMBLEM, TITLE, BIG CLEAR BUTTONS) */}
      {/* Removed marked text blocks per user request               */}
      {/* ========================================================= */}
      <div className="relative z-10 w-full max-w-5xl mx-auto px-4 sm:px-6 flex flex-col items-center text-center pt-10 sm:pt-14">
        {/* CENTER CIRCULAR EMBLEM: TDCTFIntro.webp */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="relative w-48 h-48 sm:w-64 sm:h-64 md:w-80 md:h-80 mb-3 flex items-center justify-center select-none group"
        >
          {/* Pulsing Golden Aura */}
          <div className="absolute inset-0 rounded-full bg-amber-500/25 blur-2xl animate-gold-pulse pointer-events-none" />

          <div className="relative w-full h-full transition-transform duration-700 ease-out group-hover:scale-105">
            <Image
              src="/assets/TDCTFIntro.webp"
              alt="TDCTF Medallion Emblem"
              fill
              priority
              sizes="(max-width: 640px) 192px, (max-width: 768px) 256px, 320px"
              className="object-contain drop-shadow-[0_0_35px_rgba(216,168,86,0.6)] drop-shadow-[0_0_70px_rgba(255,140,60,0.35)]"
            />
          </div>
        </motion.div>

        {/* GRAND TITLE */}
        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.7 }}
          className="font-cinzel text-5xl sm:text-7xl md:text-8xl font-black tracking-widest text-gold-gradient uppercase drop-shadow-[0_4px_22px_rgba(0,0,0,0.95)] mb-2 leading-none"
        >
          TDCTF 2026
        </motion.h1>

        {/* SUBTITLE */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.6 }}
          className="font-garamond italic text-lg sm:text-2xl md:text-3xl text-amber-100/90 max-w-2xl mb-8 font-medium tracking-wide drop-shadow-md"
        >
          Where Ancient Battle Strategy Meets Next-Generation Cyber Warfare
        </motion.p>

        {/* ========================================================= */}
        {/* BIG, PROMINENT & GORGEOUS ACTION BUTTONS (BESAR & JELAS) */}
        {/* ========================================================= */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.6 }}
          className="flex flex-wrap items-center justify-center gap-5 sm:gap-7"
        >
          {user ? (
            /* Logged in: Big ENTER ARENA Button */
            <a
              href="/challenges"
              onClick={(e) => {
                e.preventDefault()
                enterArena("/challenges")
              }}
              role="button"
              tabIndex={0}
              className="group transition-all duration-300 hover:scale-105 active:scale-95 inline-block cursor-pointer"
            >
              <Image
                src="/assets/enterarenaCTA.webp"
                alt="Enter Arena"
                width={220}
                height={68}
                priority
                className="h-14 sm:h-16 md:h-18 w-auto object-contain drop-shadow-[0_0_25px_rgba(216,168,86,0.7)] group-hover:drop-shadow-[0_0_40px_rgba(216,168,86,1)] transition-all"
              />
            </a>
          ) : (
            /* Guest: Big REGISTER NOW & LOGIN Buttons with Gate Transition */
            <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
              <a
                href="/register"
                onClick={(e) => {
                  e.preventDefault()
                  transitionTo("/register")
                }}
                role="button"
                tabIndex={0}
                className="group transition-all duration-300 hover:scale-105 active:scale-95 inline-block cursor-pointer"
              >
                <Image
                  src="/assets/register-cta-CIipNSlN.webp"
                  alt="Register CTF"
                  width={210}
                  height={64}
                  priority
                  className="h-13 sm:h-15 md:h-16 w-auto object-contain drop-shadow-[0_0_22px_rgba(216,168,86,0.6)] group-hover:drop-shadow-[0_0_36px_rgba(216,168,86,0.9)] transition-all"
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
                className="group transition-all duration-300 hover:scale-105 active:scale-95 inline-block cursor-pointer"
              >
                <Image
                  src="/assets/loginCTA.webp"
                  alt="Login"
                  width={160}
                  height={54}
                  priority
                  className="h-11 sm:h-13 md:h-14 w-auto object-contain drop-shadow-[0_0_18px_rgba(216,168,86,0.5)] group-hover:drop-shadow-[0_0_30px_rgba(216,168,86,0.8)] transition-all"
                />
              </a>
            </div>
          )}

          {/* EXPLORE THE REALM: Large, Ornate Gold Button */}
          <a
            href="#duel"
            className="group font-cinzel text-xs sm:text-sm tracking-[0.22em] text-[#ffd282] hover:text-white py-3.5 sm:py-4 px-7 sm:px-9 rounded-full border-2 border-[#d8a856]/70 hover:border-[#ffd282] bg-black/60 hover:bg-[#d8a856]/25 backdrop-blur-md transition-all duration-300 shadow-[0_4px_24px_rgba(0,0,0,0.7),0_0_20px_rgba(216,168,86,0.25)] flex items-center gap-2 hover:scale-105 active:scale-95"
          >
            <span>EXPLORE THE REALM</span>
          </a>
        </motion.div>
      </div>

      {/* RAMA ARCHER (Bottom Right Ledge, Screenshot 1) */}
      <div className="absolute right-[-1.5vw] bottom-[-1.5vh] z-20 pointer-events-none hidden md:block select-none">
        <div className="relative w-[300px] lg:w-[400px] xl:w-[460px] h-auto">
          <Image
            src="/assets/intro-ram-640-_D78Fetc.webp"
            alt="Archer on Citadel Ledge"
            width={640}
            height={800}
            priority
            className="w-full h-auto object-contain drop-shadow-[0_0_35px_rgba(255,150,60,0.35)]"
          />
        </div>
      </div>

      {/* DESCEND SCROLL CUE (Bottom Center, Matches Pinaka CTF) */}
      <a
        href="#duel"
        className="absolute bottom-5 sm:bottom-7 left-0 right-0 z-20 flex flex-col items-center gap-1.5 text-[#d8a856] hover:text-[#ffd282] drop-shadow-[0_2px_8px_rgba(6,4,2,0.95)] transition-colors group cursor-pointer"
        aria-label="Descend to Duel Section"
      >
        <span className="font-cinzel text-xs sm:text-sm tracking-[0.35em] uppercase font-bold text-[#ffd282] group-hover:tracking-[0.4em] transition-all">
          DESCEND
        </span>
        <ChevronDown className="w-4 h-4 animate-bounce text-[#d8a856]" />
      </a>
    </section>
  )
}
