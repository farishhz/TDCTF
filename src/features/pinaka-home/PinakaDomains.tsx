"use client"

import React, { useState } from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import {
  Globe,
  Fingerprint,
  RotateCcw,
  KeyRound,
  Search,
  Flag,
  ImageIcon,
  CheckCircle2,
} from "lucide-react"

interface DomainCard {
  number: string
  title: string
  icon: React.ElementType
  categorySlug: string
  description: string
}

const DOMAINS: DomainCard[] = [
  {
    number: "01",
    title: "WEB",
    icon: Globe,
    categorySlug: "web",
    description: "OWASP Top 10, SSRF, SSTI, Prototype Pollution, and modern web exploitation.",
  },
  {
    number: "02",
    title: "DIGITAL FORENSICS",
    icon: Fingerprint,
    categorySlug: "forensics",
    description: "Memory dumps, packet captures, file system analysis, and digital artifact recovery.",
  },
  {
    number: "03",
    title: "REVERSE ENGINEERING",
    icon: RotateCcw,
    categorySlug: "rev",
    description: "Binary disassembly, Ghidra decompilation, anti-debugging, and firmware analysis.",
  },
  {
    number: "04",
    title: "CRYPTOGRAPHY",
    icon: KeyRound,
    categorySlug: "crypto",
    description: "RSA factorization, ECC curve attacks, block ciphers, and PRNG exploitation.",
  },
  {
    number: "05",
    title: "OSINT",
    icon: Search,
    categorySlug: "osint",
    description: "Open-source intelligence, geolocation, persona attribution, and metadata tracing.",
  },
  {
    number: "06",
    title: "BOOT2ROOT",
    icon: Flag,
    categorySlug: "pwn",
    description: "Full privilege escalation, kernel exploitation, Docker escape, and system takeover.",
  },
  {
    number: "07",
    title: "STEGANOGRAPHY",
    icon: ImageIcon,
    categorySlug: "stego",
    description: "Steganographic payload extraction, LSB manipulation, and hidden frequency analysis.",
  },
  {
    number: "08",
    title: "SANITY & MISC",
    icon: CheckCircle2,
    categorySlug: "misc",
    description: "Esoteric programming, AI prompt injection, platform guidelines, and sanity checks.",
  },
]

export default function PinakaDomains() {
  const [hoveredCard, setHoveredCard] = useState<string | null>(null)

  return (
    <section
      id="domains"
      className="relative w-full py-24 sm:py-32 px-4 sm:px-6 lg:px-12 scroll-mt-24 overflow-hidden"
    >
      {/* Background Ambience */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-[radial-gradient(circle,rgba(216,168,86,0.08)_0%,transparent_70%)] blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Header (Matches Screenshot 4: THE ARSENAL / EIGHT DOMAINS OF BATTLE) */}
        <div className="mb-12 sm:mb-16">
          <div className="flex items-center gap-3.5 mb-3">
            <span className="font-cinzel text-xs sm:text-sm tracking-[0.35em] text-[#d8a856] font-bold uppercase">
              THE ARSENAL
            </span>
            <div className="h-[1px] flex-1 max-w-xs bg-gradient-to-r from-[#d8a856] to-transparent" />
          </div>

          <h2 className="font-cinzel text-3xl sm:text-5xl font-bold tracking-wide text-[#ffe6ad] uppercase leading-tight drop-shadow-md">
            EIGHT DOMAINS OF BATTLE
          </h2>
        </div>

        {/* 8 Domains Grid (2x4 on desktop, 2x2 on mobile - Screenshot 4) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {DOMAINS.map((domain, index) => {
            const Icon = domain.icon
            const isHovered = hoveredCard === domain.number

            return (
              <motion.div
                key={domain.number}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.06 }}
                onMouseEnter={() => setHoveredCard(domain.number)}
                onMouseLeave={() => setHoveredCard(null)}
                className="group relative"
              >
                <Link
                  href={`/challenges?category=${domain.categorySlug}`}
                  className="relative block h-[190px] sm:h-[210px] rounded-2xl overflow-hidden border border-[#d8a856]/20 bg-[#120d08]/95 shadow-[0_10px_24px_rgba(0,0,0,0.45)] transition-all duration-300 group-hover:-translate-y-2 group-hover:scale-[1.025] group-hover:border-[#d8a856]/60 group-hover:shadow-[0_20px_40px_rgba(0,0,0,0.8),0_0_20px_rgba(216,168,86,0.15)]"
                >
                  {/* Top Golden Shimmer Line */}
                  <div className="absolute top-0 left-0 right-0 h-[2px] z-20 bg-gradient-to-r from-[#d8a856] via-[#ffd282] to-[#d8a856] opacity-80 group-hover:opacity-100 transition-opacity" />

                  {/* Inner Container */}
                  <div className="relative z-10 h-full w-full p-5 sm:p-6 flex flex-col items-center justify-center text-center overflow-hidden">
                    {/* Radial Spotlight on Hover */}
                    <div
                      className={`absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(216,168,86,0.18)_0%,transparent_70%)] transition-opacity duration-300 pointer-events-none ${
                        isHovered ? "opacity-100" : "opacity-0"
                      }`}
                    />

                    {/* Top Left Domain Numeral (01, 02...) */}
                    <span className="absolute top-3.5 left-4 font-cinzel text-xs sm:text-sm font-semibold tracking-widest text-[#d8a856] opacity-75 group-hover:opacity-100 transition-opacity">
                      {domain.number}
                    </span>

                    {/* Giant Watermark Background Icon */}
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      <Icon className="w-24 h-24 text-[#d8a856] opacity-[0.06] group-hover:opacity-[0.14] group-hover:scale-110 transition-all duration-500" />
                    </div>

                    {/* Center Small Icon in circular frame */}
                    <div className="relative z-10 w-11 h-11 rounded-full bg-[#d8a856]/10 border border-[#d8a856]/35 flex items-center justify-center mb-3 group-hover:border-[#ffd282] group-hover:bg-[#d8a856]/20 transition-all duration-300">
                      <Icon className="w-5 h-5 text-[#ffd282] group-hover:scale-110 transition-transform" />
                    </div>

                    {/* Domain Title */}
                    <h3 className="relative z-10 font-cinzel text-base sm:text-lg font-bold tracking-[0.12em] text-[#ffe6ad] group-hover:text-white transition-colors uppercase leading-tight">
                      {domain.title}
                    </h3>

                    {/* Brief description that reveals on hover */}
                    <p className="relative z-10 text-[11px] text-[#cfc2ad]/80 mt-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 max-w-[200px] line-clamp-2">
                      {domain.description}
                    </p>
                  </div>
                </Link>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
