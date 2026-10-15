"use client"

import React from "react"
import Image from "next/image"
import { motion } from "framer-motion"

export default function PinakaDuel() {
  return (
    <section
      id="duel"
      className="relative w-full min-h-screen flex flex-col justify-between items-center overflow-hidden scroll-mt-16 select-none bg-[#060402]"
    >
      {/* Background Ambience Layers */}
      <div className="absolute inset-0 pointer-events-none z-0">
        {/* Base Scenic Background */}
        <div className="absolute inset-0">
          <Image
            src="/assets/baclgroundchen.png"
            alt="Battle Realm Background"
            fill
            quality={95}
            className="object-cover object-center opacity-60"
          />
        </div>

        {/* Top Vignette Transition from Hero */}
        <div className="absolute top-0 left-0 right-0 h-40 bg-gradient-to-b from-[#060402] to-transparent" />

        {/* Bottom Vignette Transition to About */}
        <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[#060402] via-[#060402]/80 to-transparent" />

        {/* Center Fiery Glow behind Demon Chest and Arrow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-[radial-gradient(circle,rgba(255,140,50,0.18)_0%,rgba(180,60,20,0.08)_50%,transparent_75%)] blur-3xl pointer-events-none" />
      </div>

      {/* TOP / CENTER: EPIC PHILOSOPHICAL COPY (Screenshot 3) */}
      <motion.div
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-20 max-w-2xl px-6 pt-32 sm:pt-36 text-center flex flex-col items-center"
      >
        {/* Dark radial glow backdrop behind the text for crystal-clear readability */}
        <div className="absolute -inset-10 -z-10 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(6,4,2,0.95)_0%,rgba(6,4,2,0.78)_55%,transparent_78%)] pointer-events-none" />

        {/* Kicker */}
        <p className="font-cinzel text-xs sm:text-sm md:text-base font-semibold tracking-[0.32em] text-[#ffd98a] uppercase mb-3.5 drop-shadow-[0_2px_8px_rgba(6,4,2,1)]">
          {"// TEN HEADS · ONE ARROW"}
        </p>

        {/* Headline */}
        <h2 className="font-cinzel text-3xl sm:text-5xl md:text-6xl font-black tracking-wider text-[#ffe6ad] uppercase leading-tight mb-4 drop-shadow-[0_3px_14px_rgba(6,4,2,1)] text-balance">
          EVERY SYSTEM HAS A{" "}
          <span className="text-[#ffd282] whitespace-nowrap underline decoration-[#d8a856]/50">
            TEN-HEADED
          </span>{" "}
          PROBLEM.
        </h2>

        {/* Subtitle Quote */}
        <p className="font-garamond italic text-lg sm:text-2xl md:text-3xl text-[#fff7e8] leading-relaxed drop-shadow-[0_2px_10px_rgba(6,4,2,1)] max-w-xl mb-4 font-medium">
          &ldquo;Cut one head and another answers. Find the weak point, not the loudest one.&rdquo;
        </p>

        {/* Tactical Principle Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-black/80 border border-[#d8a856]/40 shadow-[0_0_15px_rgba(216,168,86,0.25)]">
          <span className="h-2 w-2 rounded-full bg-amber-400 animate-pulse" />
          <span className="font-cinzel text-[10px] sm:text-xs tracking-widest text-[#ffd282] uppercase font-bold">
            STRATEGY OVER BRUTE FORCE · CYBER WARFARE AT SMKN 8
          </span>
        </div>
      </motion.div>

      {/* BOTTOM: THE MASTERPIECE BATTLE ARTWORK (RAMA VS RAVANA 10 KEPALA) */}
      {/* Exact illustration from Pinaka CTF (intro-duel-1200-DheBpw2R.webp) */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 30 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.9, delay: 0.15, ease: "easeOut" }}
        className="relative z-10 w-full max-w-7xl mx-auto px-2 sm:px-6 flex items-end justify-center pointer-events-none mt-6 sm:mt-10"
      >
        <div className="relative w-full aspect-[16/9] sm:aspect-[21/9] max-h-[58vh]">
          <Image
            src="/assets/intro-duel-1200-DheBpw2R.webp"
            alt="Rama draws the Pinaka bow, facing the ten-headed Ravana"
            fill
            priority
            quality={95}
            sizes="(max-width: 1280px) 100vw, 1280px"
            className="object-contain object-bottom drop-shadow-[0_0_50px_rgba(255,100,40,0.35)]"
          />
        </div>
      </motion.div>
    </section>
  )
}
