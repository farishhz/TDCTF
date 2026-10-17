import React from "react"
import Image from "next/image"

export interface LoaderProps {
  size?: number
  color?: string
  fullscreen?: boolean
  label?: string
}

export default function Loader({
  size = 44,
  color = "text-[#d8a856]",
  fullscreen = false,
  label = "INITIALIZING ARENA",
}: LoaderProps) {
  if (fullscreen) {
    return (
      <div className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#060402]/92 backdrop-blur-md select-none">
        {/* Soft Ambient Gold Aura */}
        <div className="absolute w-72 h-72 rounded-full bg-amber-500/20 blur-3xl animate-pulse pointer-events-none" />

        {/* Center Medallion with Dual Rune Rings */}
        <div className="relative w-24 h-24 sm:w-28 sm:h-28 flex items-center justify-center">
          {/* Outer dashed spinning rune ring (clockwise) */}
          <div className="absolute -inset-3.5 rounded-full border border-dashed border-[#d8a856]/45 animate-spin [animation-duration:14s] pointer-events-none" />

          {/* Middle thin rune ring */}
          <div className="absolute -inset-1.5 rounded-full border border-[#f2c879]/30 pointer-events-none" />

          {/* Glowing Aura Ring */}
          <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-[#8a6829]/40 via-[#f2c879]/20 to-[#d8a856]/40 blur-sm pointer-events-none" />

          {/* TDCTF Medallion Image */}
          <div className="relative w-full h-full animate-pulse [animation-duration:3s]">
            <Image
              src="/assets/TDCTFIntro.webp"
              alt="TDCTF Medallion"
              fill
              priority
              sizes="112px"
              className="object-contain filter drop-shadow-[0_0_20px_rgba(216,168,86,0.8)] drop-shadow-[0_0_35px_rgba(255,140,60,0.35)] select-none"
            />
          </div>
        </div>

        {/* Loading Label & Energy Bar */}
        <div className="mt-6 flex flex-col items-center text-center">
          <span
            className="text-xs sm:text-sm font-black tracking-[0.35em] text-[#f2c879] uppercase drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]"
            style={{ fontFamily: "'Cinzel', Georgia, serif" }}
          >
            {label}
          </span>
          <span className="font-mono text-[9px] sm:text-[10px] text-[#b8ac97] tracking-[0.25em] uppercase mt-1">
            Cyber Defense Arena Active
          </span>

          {/* Golden Shimmer Energy Bar */}
          <div className="w-32 h-1 mt-3 bg-black/80 rounded-full overflow-hidden border border-[#d8a856]/40">
            <div className="h-full bg-gradient-to-r from-[#d8a856] via-[#ffd282] to-[#d8a856] animate-pulse w-full shadow-[0_0_8px_#f2c879]" />
          </div>
        </div>
      </div>
    )
  }

  // Non-fullscreen compact loader (used inside cards, modals, table rows)
  return (
    <div className="flex items-center justify-center select-none" role="status" aria-label="Loading">
      <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
        {/* Soft glowing ambient backing */}
        <div className="absolute inset-0 rounded-full bg-amber-500/10 blur-sm" />

        {/* Spinning Golden Cyber Rune Wheel */}
        <svg
          className={`animate-spin ${color} relative z-10`}
          width={size}
          height={size}
          viewBox="0 0 50 50"
        >
          {/* Base Track */}
          <circle
            className="opacity-20"
            cx="25"
            cy="25"
            r="20"
            stroke="currentColor"
            strokeWidth="3.5"
            fill="none"
          />
          {/* Outer Dashed Orbit */}
          <circle
            className="opacity-40"
            cx="25"
            cy="25"
            r="20"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeDasharray="4 6"
            fill="none"
          />
          {/* Active Glowing Arc */}
          <circle
            className="opacity-90 filter drop-shadow-[0_0_4px_currentColor]"
            cx="25"
            cy="25"
            r="20"
            stroke="currentColor"
            strokeWidth="3.5"
            strokeLinecap="round"
            fill="none"
            strokeDasharray="75 140"
            strokeDashoffset="0"
          />
        </svg>
      </div>
    </div>
  )
}
