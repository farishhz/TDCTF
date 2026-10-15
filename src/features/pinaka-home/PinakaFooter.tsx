"use client"

import React from "react"
import Link from "next/link"
import Image from "next/image"
import { Shield, Heart, ArrowUp } from "lucide-react"
import { VERSION, BUILD_TIME } from "@/_vars/version"

export default function PinakaFooter() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <footer className="relative w-full border-t border-amber-900/40 bg-[#050302] pt-16 pb-12 overflow-hidden">
      {/* Decorative Golden Top Center Crest */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center">
        <div className="w-8 h-8 rounded-full bg-[#0a0604] border border-amber-500/60 flex items-center justify-center shadow-[0_0_15px_rgba(212,175,55,0.4)]">
          <Shield className="w-4 h-4 text-amber-300" />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center pb-12 border-b border-amber-950/60">
          {/* Brand & Organizers Info (5 cols) */}
          <div className="md:col-span-5 flex flex-col items-center md:items-start text-center md:text-left">
            <div className="flex items-center gap-3 mb-2">
              <div className="flex items-center">
                <Image
                  src="/assets/smkn8logo.png"
                  alt="SMKN 8 Logo"
                  width={32}
                  height={32}
                  className="h-8 w-auto object-contain drop-shadow-[0_0_8px_rgba(216,168,86,0.3)] select-none"
                />
              </div>
              <span className="font-cinzel text-xl font-bold tracking-widest text-gold-gradient">
                TDCTF 2026
              </span>
            </div>
            <p className="font-cinzel text-xs font-bold text-amber-300/90 tracking-wider mb-1">
              ORGANISED BY THE VOCATIONAL HIGH SCHOOL 8, JAKARTA
            </p>
            <p className="text-xs text-amber-200/60 font-sans max-w-sm">
              Platform Capture The Flag dan Cybersecurity Arena modern yang memadukan doktrin strategi pertahanan taktis dengan teknologi siber masa depan.
            </p>
          </div>

          {/* Quick Nav Links (4 cols) */}
          <div className="md:col-span-4 flex flex-wrap justify-center gap-x-6 gap-y-2 font-cinzel text-xs tracking-wider text-amber-200/70">
            <a href="#about" className="hover:text-amber-300 transition-colors">
              ABOUT
            </a>
            <a href="#domains" className="hover:text-amber-300 transition-colors">
              DOMAINS
            </a>
            <a href="#partners" className="hover:text-amber-300 transition-colors">
              PARTNERS
            </a>
            <a href="#faq" className="hover:text-amber-300 transition-colors">
              FAQ
            </a>
            <Link href="/scoreboard" className="hover:text-amber-300 transition-colors">
              SCOREBOARD
            </Link>
          </div>

          {/* Back to Top & Build Badge (3 cols) */}
          <div className="md:col-span-3 flex flex-col items-center md:items-end gap-3">
            <button
              onClick={scrollToTop}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-950/40 border border-amber-600/30 font-cinzel text-xs text-amber-300 hover:text-amber-100 hover:border-amber-400 hover:bg-amber-900/40 transition-all group"
            >
              <span>RETURN TO TOP</span>
              <ArrowUp className="w-3.5 h-3.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>
            <div className="flex items-center gap-2 text-[10px] font-mono text-amber-400/60">
              <span className="px-1.5 py-0.5 rounded bg-amber-950 border border-amber-800/40 text-amber-300">
                v{VERSION}
              </span>
              <span>•</span>
              <span>{BUILD_TIME.split("T")[0]}</span>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Developer Credit */}
        <div className="pt-8 flex flex-col lg:flex-row items-center justify-between text-center lg:text-left text-xs text-amber-300/50 gap-4">
          <p>
            &copy; 2026 <span className="text-amber-300 font-semibold">TDCTF</span>. Organised by{" "}
            <span className="text-amber-200 font-semibold">Vocational High School 8, Jakarta</span>. All rights reserved.
          </p>

          {/* Developer & Founder Badge */}
          <div className="flex items-center flex-wrap justify-center gap-2 text-[11px]">
            <a
              href="https://github.com/farishhz"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 px-3 py-1 rounded-full border border-amber-600/30 bg-amber-950/40 hover:bg-amber-900/40 hover:border-amber-400 transition-all text-amber-200/90 hover:text-amber-100 shadow-[0_0_12px_rgba(216,168,86,0.15)]"
            >
              <span className="font-mono text-[10px] text-amber-400/80">dev github:</span>
              <span className="font-semibold text-amber-300 underline underline-offset-2">farishhz</span>
              <span className="text-amber-500/50">•</span>
              <span className="font-cinzel font-bold text-amber-200 text-[10px]">Alfarisi Azmir</span>
              <span className="text-amber-400/60 text-[10px]">(Founder - Lead Developer)</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
