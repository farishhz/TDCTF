"use client"

import React from "react"
import Link from "next/link"
import Image from "next/image"
import { Shield } from "lucide-react"
import { TDCTF } from "@/_vars/const"
import { useSystemSettings } from "@/shared/contexts/SystemSettingsContext"

export default function PinakaFooter() {
  const { settings } = useSystemSettings()
  const discordLink = settings.discord_link || TDCTF.tdctf_discord
  const currentYear = new Date().getFullYear()

  const communityLinks = [
    { label: "Discord", href: discordLink },
    { label: "Instagram", href: "https://www.instagram.com" },
    { label: "GitHub", href: TDCTF.tdctf_github },
    { label: "Scoreboard", href: "/scoreboard" },
  ]

  const platformLinks = [
    { label: "Rules & Guidelines", href: "/rules" },
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms & Conditions", href: "/terms" },
    { label: "Challenges Arena", href: "/challenges" },
  ]

  return (
    <footer
      className="relative w-full pt-16 sm:pt-24 pb-10 px-5 sm:px-10 lg:px-20"
      style={{
        background: "radial-gradient(ellipse 60% 70% at 12% 0%, rgba(216, 168, 86, 0.08), transparent 70%)",
      }}
    >
      {/* Top Border Line with Gradient */}
      <div
        className="absolute top-0 left-0 right-0 h-[1px] pointer-events-none"
        style={{
          background: "linear-gradient(90deg, transparent, rgba(216, 168, 86, 0.5) 20%, rgba(216, 168, 86, 0.5) 80%, transparent)",
        }}
      />

      {/* Decorative Golden Center Diamond */}
      <div
        className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rotate-45 pointer-events-none"
        style={{
          background: "#d8a856",
          boxShadow: "0 0 14px rgba(216, 168, 86, 0.7)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-[1500px] mx-auto">
        {/* Top Grid: Brand + Columns */}
        <div className="grid grid-cols-1 md:grid-cols-[1.7fr_1fr_1fr] gap-10 lg:gap-20 pb-12">
          {/* Brand Col */}
          <div className="flex flex-col items-start gap-5">
            {/* Lockup: Logo + Wordmark */}
            <div className="flex items-center gap-4 sm:gap-6">
              <div className="relative w-16 h-16 sm:w-20 sm:h-20 shrink-0">
                <Image
                  src="/assets/smkn8logo.png"
                  alt="TDCTF Logo"
                  width={140}
                  height={140}
                  className="w-full h-full object-contain filter drop-shadow-[0_6px_22px_rgba(216,168,86,0.3)] select-none"
                />
              </div>
              <div className="flex flex-col line-none" style={{ fontFamily: "'Cinzel', Georgia, serif" }}>
                <strong className="text-3xl sm:text-5xl font-semibold tracking-wide text-[#f2c879] leading-none">
                  TDCTF
                </strong>
                <span className="text-sm sm:text-lg tracking-[0.5em] text-[#d8a856] mt-2 font-medium">
                  2026
                </span>
              </div>
            </div>

            {/* Descriptor */}
            <p
              className="text-base sm:text-lg leading-relaxed text-[#b8ac97] max-w-lg"
              style={{ fontFamily: "'EB Garamond', Georgia, serif" }}
            >
              Kompetisi nasional Capture The Flag dan Cybersecurity Arena modern yang diselenggarakan oleh SMK Negeri 8 Jakarta. Memadukan doktrin strategi pertahanan taktis dengan keunggulan eksploitasi siber masa depan.
            </p>

            {/* Tagline */}
            <p
              className="text-base sm:text-lg italic text-[#d8a856]"
              style={{ fontFamily: "'EB Garamond', Georgia, serif" }}
            >
              || Strategy protects those who master it. ||
            </p>
          </div>

          {/* Community Links */}
          <div>
            <p
              className="text-xs sm:text-sm tracking-[0.22em] uppercase text-[#d8a856] mb-4 font-semibold"
              style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
            >
              Community
            </p>
            <ul className="flex flex-col gap-3">
              {communityLinks.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                    rel={item.href.startsWith("http") ? "noreferrer noopener" : undefined}
                    className="text-base sm:text-lg text-[#b8ac97] hover:text-[#f2c879] transition-colors"
                    style={{ fontFamily: "'EB Garamond', Georgia, serif" }}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Platform & Legal Links */}
          <div>
            <p
              className="text-xs sm:text-sm tracking-[0.22em] uppercase text-[#d8a856] mb-4 font-semibold"
              style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
            >
              Platform &amp; Legal
            </p>
            <ul className="flex flex-col gap-3">
              {platformLinks.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-base sm:text-lg text-[#b8ac97] hover:text-[#f2c879] transition-colors"
                    style={{ fontFamily: "'EB Garamond', Georgia, serif" }}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Organizers Line */}
        <div className="flex items-center gap-3.5 flex-wrap py-6 border-t border-[#d8a856]/15">
          <div className="h-9 px-3 rounded-md bg-[#efe6d8]/90 border border-[#d8a856]/40 flex items-center justify-center shrink-0 shadow-sm">
            <Image
              src="/assets/smkn8logo.png"
              alt="SMKN 8 Jakarta"
              width={26}
              height={26}
              className="h-6 w-auto object-contain"
            />
          </div>
          <span
            className="text-xs sm:text-sm tracking-[0.12em] uppercase text-[#b8ac97]"
            style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
          >
            SMK Negeri 8 Jakarta &bull; Cyber Defense &amp; Information Security Division &bull; Organised by Tenka Developer
          </span>
        </div>

        {/* Bottom Bar: Copyright & Socials */}
        <div className="flex flex-wrap items-center justify-between gap-5 pt-7 border-t border-[#d8a856]/20">
          <div
            className="flex items-center gap-3 text-base sm:text-lg text-[#b8ac97]"
            style={{ fontFamily: "'EB Garamond', Georgia, serif" }}
          >
            <Shield className="w-5 h-5 text-[#d8a856] shrink-0" aria-hidden="true" />
            <span>&copy; {currentYear} TDCTF. All rights reserved.</span>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-3">
            {/* Discord */}
            <a
              href={discordLink}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="Discord"
              className="w-9 h-9 rounded-full border border-[#d8a856]/40 text-[#d8a856] hover:text-[#f2c879] hover:border-[#f2c879] grid place-items-center bg-black/30 transition-all hover:scale-105"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.929 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.893.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
              </svg>
            </a>

            {/* Instagram */}
            <a
              href="https://www.instagram.com"
              target="_blank"
              rel="noreferrer noopener"
              aria-label="Instagram"
              className="w-9 h-9 rounded-full border border-[#d8a856]/40 text-[#d8a856] hover:text-[#f2c879] hover:border-[#f2c879] grid place-items-center bg-black/30 transition-all hover:scale-105"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </a>

            {/* GitHub */}
            <a
              href={TDCTF.tdctf_github}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="GitHub"
              className="w-9 h-9 rounded-full border border-[#d8a856]/40 text-[#d8a856] hover:text-[#f2c879] hover:border-[#f2c879] grid place-items-center bg-black/30 transition-all hover:scale-105"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
