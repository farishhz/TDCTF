"use client"

import React, { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { Menu, X, Shield, Terminal, Trophy } from "lucide-react"
import { useAuth } from "@/shared/contexts/AuthContext"
import DevConfig from "@/widgets/dev-config"
import { playHeadshotSound } from "@/shared/lib/sound"
import { useArenaTransition } from "@/shared/components/ArenaTransition"

export default function PinakaNavbar() {
  const { user } = useAuth()
  const { enterArena, transitionTo } = useArenaTransition()
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeHash, setActiveHash] = useState("#home")

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30)
      const sections = ["home", "about", "duel", "domains", "partners", "faq", "contact"]
      for (const section of sections) {
        const el = document.getElementById(section)
        if (el) {
          const rect = el.getBoundingClientRect()
          if (rect.top <= 200 && rect.bottom >= 200) {
            setActiveHash(`#${section}`)
            break
          }
        }
      }
    }
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const navLinks = [
    { label: "HOME", href: "#home" },
    { label: "ABOUT", href: "#about" },
    { label: "DUEL", href: "#duel" },
    { label: "DOMAINS", href: "#domains" },
    { label: "PARTNERS", href: "#partners" },
    { label: "FAQ", href: "#faq" },
    { label: "CONTACT", href: "#contact" },
  ]

  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith("#")) {
      e.preventDefault()
      const elem = document.querySelector(href)
      if (elem) {
        elem.scrollIntoView({ behavior: "smooth" })
        setActiveHash(href)
        setMobileMenuOpen(false)
      }
    }
  }

  return (
    <header className="fixed top-2 sm:top-5 left-0 right-0 z-50 flex justify-center px-3 sm:px-6 pointer-events-none transition-all duration-300">
      {/* Floating Capsule Container */}
      <div
        className={`pointer-events-auto relative w-full max-w-7xl rounded-2xl transition-all duration-300 ${
          scrolled
            ? "bg-[#060402]/95 backdrop-blur-xl shadow-[0_18px_44px_rgba(0,0,0,0.85)]"
            : "bg-[#060402]/85 backdrop-blur-md shadow-[0_12px_36px_rgba(0,0,0,0.7)]"
        }`}
        style={{
          border: "1px solid rgba(216, 168, 86, 0.6)",
        }}
      >
        {/* Left Torch Corner Ornament - Fitted accurately to navbar frame */}
        <div className="absolute -left-[3px] top-1/2 -translate-y-1/2 h-[122%] pointer-events-none select-none z-20 hidden md:block">
          <Image
            src="/assets/navbar-corner-left-MuLnUBYF.webp"
            alt=""
            width={83}
            height={140}
            priority
            className="h-full w-auto object-contain drop-shadow-[0_0_8px_rgba(255,150,60,0.4)]"
          />
        </div>

        {/* Right Torch Corner Ornament - Fitted accurately to navbar frame */}
        <div className="absolute -right-[3px] top-1/2 -translate-y-1/2 h-[122%] pointer-events-none select-none z-20 hidden md:block">
          <Image
            src="/assets/navbar-corner-right-CVVSVvP0.webp"
            alt=""
            width={83}
            height={140}
            priority
            className="h-full w-auto object-contain drop-shadow-[0_0_8px_rgba(255,150,60,0.4)]"
          />
        </div>

        {/* Inner Ornate Frame Border (like _frame_u2r8n_32 in css.css) */}
        <div
          className="absolute inset-[3px] rounded-[13px] pointer-events-none"
          style={{ border: "1px solid rgba(216, 168, 86, 0.28)" }}
        />

        <div className="relative z-10 flex items-center justify-between px-3 sm:px-5 md:pl-12 md:pr-12 lg:pl-14 lg:pr-14 py-2 sm:py-2.5 h-14 sm:h-16 gap-2 sm:gap-4">
          {/* LEFT: SMKN 8 Jakarta Crest + Vertical Divider + TDCTF Brand Wordmark */}
          <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
            {/* SMKN 8 Jakarta Logo Crest - Clean, unbordered */}
            <div className="flex items-center" title="SMKN 8 Jakarta - Host & Organizer">
              <Image
                src="/assets/smkn8logo.png"
                alt="SMKN 8 Jakarta"
                width={32}
                height={32}
                className="h-7 sm:h-8 w-auto object-contain drop-shadow-[0_0_8px_rgba(216,168,86,0.35)] select-none transition-transform hover:scale-105"
              />
            </div>

            {/* Elegant Vertical Divider */}
            <div className="h-5 w-[1px] bg-gradient-to-b from-transparent via-[#d8a856]/60 to-transparent" />

            {/* TDCTF Brand Title */}
            <Link
              href="#home"
              onClick={(e) => handleSmoothScroll(e, "#home")}
              className="group flex flex-col text-left justify-center cursor-pointer"
            >
              <span className="font-cinzel text-base sm:text-lg lg:text-xl font-bold tracking-[0.14em] text-[#ffd282] group-hover:brightness-110 transition-all leading-none">
                TDCTF
              </span>
              <span className="text-[7.5px] sm:text-[8.5px] font-cinzel font-semibold tracking-[0.28em] text-[#d8a856] uppercase mt-0.5 opacity-90 leading-none">
                EST. 2026
              </span>
            </Link>
          </div>

          {/* CENTER: Navigation Links (Fluid, auto-centered with non-colliding responsive gaps) */}
          <nav className="hidden lg:flex items-center justify-center gap-3 xl:gap-5 2xl:gap-7 font-cinzel text-[11px] xl:text-xs tracking-[0.08em] xl:tracking-[0.12em] flex-1 min-w-0">
            {navLinks.map((link) => {
              const isActive = activeHash === link.href
              return (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleSmoothScroll(e, link.href)}
                  className={`relative py-1 whitespace-nowrap transition-colors uppercase ${
                    isActive
                      ? "text-[#ffd282] font-bold after:content-[''] after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[1px] after:bg-gradient-to-r after:from-transparent after:via-[#ffd282] after:to-transparent"
                      : "text-[#cfc2ad] hover:text-[#ffd282]"
                  }`}
                >
                  {link.label}
                </a>
              )
            })}
          </nav>

          {/* RIGHT: Dev Config, Dynamic CTA & TDCTF Logo */}
          <div className="flex items-center gap-2 sm:gap-3 lg:gap-3.5 flex-shrink-0">
            {/* Dev Config Widget (Localhost / Dev setup) */}
            <DevConfig />

            {/* Dynamic CTA: Enter Arena if logged in, Login if guest - Enlarged & Clarified */}
            <div className="flex-shrink-0">
              {user ? (
                <a
                  href="/challenges"
                  onClick={(e) => {
                    e.preventDefault()
                    enterArena("/challenges")
                  }}
                  role="button"
                  tabIndex={0}
                  className="group relative inline-flex items-center transition-transform duration-200 hover:scale-105 active:scale-95 cursor-pointer"
                >
                  <Image
                    src="/assets/enterarenaCTA.webp"
                    alt="Enter Arena"
                    width={150}
                    height={46}
                    priority
                    className="h-9 sm:h-10 md:h-11 lg:h-11.5 w-auto object-contain drop-shadow-[0_0_14px_rgba(216,168,86,0.55)] group-hover:drop-shadow-[0_0_24px_rgba(255,210,130,0.85)] filter brightness-105 group-hover:brightness-115 transition-all"
                  />
                </a>
              ) : (
                <a
                  href="/login"
                  onClick={(e) => {
                    e.preventDefault()
                    transitionTo("/login")
                  }}
                  role="button"
                  tabIndex={0}
                  className="group relative inline-flex items-center transition-transform duration-200 hover:scale-105 active:scale-95 cursor-pointer"
                >
                  <Image
                    src="/assets/loginCTA.webp"
                    alt="Login"
                    width={124}
                    height={40}
                    priority
                    className="h-8 sm:h-9 md:h-10 lg:h-10.5 w-auto object-contain drop-shadow-[0_0_12px_rgba(216,168,86,0.5)] group-hover:drop-shadow-[0_0_22px_rgba(255,210,130,0.8)] filter brightness-105 group-hover:brightness-115 transition-all"
                  />
                </a>
              )}
            </div>

            {/* TDCTF Brand Mark Emblem on the Far Right */}
            <div className="flex items-center flex-shrink-0 pl-0.5 sm:pl-1">
              <div className="h-6 w-[1px] bg-gradient-to-b from-transparent via-[#d8a856]/50 to-transparent mr-2 sm:mr-3" />
              <Link
                href="#home"
                onClick={(e) => handleSmoothScroll(e, "#home")}
                className="group flex items-center justify-center transition-transform duration-200 hover:scale-110 active:scale-95"
                title="TDCTF Official Logo"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/assets/tdctf-mark.png"
                  alt="TDCTF Logo"
                  className="h-7 sm:h-8 lg:h-8.5 w-auto object-contain drop-shadow-[0_0_10px_rgba(255,210,130,0.6)] group-hover:drop-shadow-[0_0_18px_rgba(255,210,130,1)] transition-all select-none"
                />
              </Link>
            </div>

            {/* Mobile Menu Toggle Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle Navigation"
              className="lg:hidden p-1.5 sm:p-2 text-[#ffd282] hover:text-white rounded-lg border border-[#d8a856]/40 bg-black/50 transition-colors flex-shrink-0"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden relative border-t border-[#d8a856]/30 px-5 py-4 flex flex-col gap-3 font-cinzel text-xs tracking-wider animate-fade-in bg-[#060402]/98 rounded-b-2xl">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleSmoothScroll(e, link.href)}
                className={`py-1.5 border-b border-[#d8a856]/15 uppercase ${
                  activeHash === link.href ? "text-[#ffd282] font-bold" : "text-[#cfc2ad]"
                }`}
              >
                {link.label}
              </a>
            ))}
            <div className="flex items-center justify-between pt-2">
              <Link
                href="/scoreboard"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-1.5 text-[#ffd282] text-xs"
              >
                <Trophy className="w-3.5 h-3.5 text-amber-400" />
                <span>SCOREBOARD</span>
              </Link>
              <a
                href="/challenges"
                onClick={(e) => {
                  e.preventDefault()
                  setMobileMenuOpen(false)
                  enterArena("/challenges")
                }}
                role="button"
                tabIndex={0}
                className="flex items-center gap-1.5 text-[#ffd282] text-xs cursor-pointer"
              >
                <Terminal className="w-3.5 h-3.5 text-amber-400" />
                <span>ARENA</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
