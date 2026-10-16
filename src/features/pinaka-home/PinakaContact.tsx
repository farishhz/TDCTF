"use client"

import React from "react"
import { MapPin, Mail, MessageSquare, PhoneCall } from "lucide-react"
import { TDCTF } from "@/_vars/const"
import { useSystemSettings } from "@/shared/contexts/SystemSettingsContext"

export default function PinakaContact() {
  const { settings } = useSystemSettings()
  const discordLink = settings.discord_link || TDCTF.tdctf_discord
  const venueAddress = "SMK Negeri 8 Jakarta, Jl. Pejaten Raya, RT.7/RW.6, Pejaten Barat, Ps. Minggu, Jakarta Selatan"
  const venueMapUrl = "https://maps.google.com/maps?q=SMK%20Negeri%208%20Jakarta&t=&z=15&ie=UTF8&iwloc=&output=embed"

  return (
    <section
      id="contact"
      className="relative w-full py-16 sm:py-24 px-5 sm:px-10 lg:px-20 scroll-mt-24"
      aria-label="Contact Us"
    >
      <div className="relative z-10 max-w-[1500px] mx-auto grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-10 lg:gap-20 items-center">
        {/* Left Column: Info */}
        <div className="flex flex-col items-start">
          {/* Eyebrow with gold horizontal trail */}
          <div className="flex items-center gap-3.5 mb-4">
            <span
              className="text-base sm:text-lg tracking-[0.35em] uppercase text-[#d8a856]"
              style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
            >
              Still Have Questions?
            </span>
            <div className="w-12 h-[1px] bg-gradient-to-r from-[#d8a856] to-transparent" />
          </div>

          {/* Heading */}
          <h2
            className="text-2xl sm:text-4xl font-semibold text-[#efe6d8] mb-5 tracking-wide"
            style={{ fontFamily: "'Cinzel', Georgia, serif" }}
          >
            Get in Touch with the Organizers
          </h2>

          {/* Copy Description */}
          <p
            className="text-base sm:text-lg leading-relaxed text-[#b8ac97] mb-8 max-w-xl text-justify"
            style={{ fontFamily: "'EB Garamond', Georgia, serif" }}
          >
            Untuk pertanyaan seputar pendaftaran kompetisi, kerjasama sponsorship, verifikasi akun, atau informasi teknis arena TDCTF, silakan hubungi saluran resmi kami di bawah. Tim panitia pelaksana SMK Negeri 8 Jakarta siap membantu Anda.
          </p>

          {/* Info List */}
          <ul className="flex flex-col gap-5 w-full mb-8">
            {/* Venue */}
            <li className="flex items-center gap-3.5">
              <span
                className="shrink-0 w-11 h-11 rounded-[10px] border border-[#d8a856]/40 grid place-items-center text-[#d8a856] bg-black/40 shadow-sm"
                aria-hidden="true"
              >
                <MapPin className="w-5 h-5" />
              </span>
              <div className="flex flex-col">
                <span
                  className="text-xs sm:text-sm tracking-[0.06em] uppercase text-[#b8ac97]"
                  style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
                >
                  Venue:
                </span>
                <a
                  href="https://maps.app.goo.gl/smkn8jakarta"
                  target="_blank"
                  rel="noreferrer noopener"
                  className="text-base sm:text-lg font-medium text-[#efe6d8] hover:text-[#f2c879] transition-colors leading-tight"
                  style={{ fontFamily: "'EB Garamond', Georgia, serif" }}
                >
                  SMK Negeri 8 Jakarta, Pejaten Barat, Ps. Minggu
                </a>
              </div>
            </li>

            {/* Email */}
            <li className="flex items-center gap-3.5">
              <span
                className="shrink-0 w-11 h-11 rounded-[10px] border border-[#d8a856]/40 grid place-items-center text-[#d8a856] bg-black/40 shadow-sm"
                aria-hidden="true"
              >
                <Mail className="w-5 h-5" />
              </span>
              <a
                href="mailto:contact@alfarisiazmir.my.id"
                className="flex flex-col group transition-colors"
              >
                <span
                  className="text-xs sm:text-sm tracking-[0.06em] uppercase text-[#b8ac97]"
                  style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
                >
                  Email:
                </span>
                <span
                  className="text-base sm:text-lg font-medium text-[#efe6d8] group-hover:text-[#f2c879] transition-colors leading-tight"
                  style={{ fontFamily: "'EB Garamond', Georgia, serif" }}
                >
                  contact@alfarisiazmir.my.id
                </span>
              </a>
            </li>

            {/* Community / Discord */}
            <li className="flex items-center gap-3.5">
              <span
                className="shrink-0 w-11 h-11 rounded-[10px] border border-[#d8a856]/40 grid place-items-center text-[#d8a856] bg-black/40 shadow-sm"
                aria-hidden="true"
              >
                <MessageSquare className="w-5 h-5" />
              </span>
              <a
                href={discordLink}
                target="_blank"
                rel="noreferrer noopener"
                className="flex flex-col group transition-colors"
              >
                <span
                  className="text-xs sm:text-sm tracking-[0.06em] uppercase text-[#b8ac97]"
                  style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
                >
                  Community / Discord:
                </span>
                <span
                  className="text-base sm:text-lg font-medium text-[#efe6d8] group-hover:text-[#f2c879] transition-colors leading-tight"
                  style={{ fontFamily: "'EB Garamond', Georgia, serif" }}
                >
                  Join our official Discord community
                </span>
              </a>
            </li>
          </ul>

          {/* Social Links */}
          <div className="flex items-center gap-3">
            {/* Discord */}
            <a
              href={discordLink}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="Discord"
              className="w-10 h-10 rounded-full border border-[#d8a856]/40 text-[#d8a856] hover:text-[#f2c879] hover:border-[#f2c879] grid place-items-center bg-black/30 transition-all hover:scale-105 active:scale-95"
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
              className="w-10 h-10 rounded-full border border-[#d8a856]/40 text-[#d8a856] hover:text-[#f2c879] hover:border-[#f2c879] grid place-items-center bg-black/30 transition-all hover:scale-105 active:scale-95"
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
              className="w-10 h-10 rounded-full border border-[#d8a856]/40 text-[#d8a856] hover:text-[#f2c879] hover:border-[#f2c879] grid place-items-center bg-black/30 transition-all hover:scale-105 active:scale-95"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2z" />
              </svg>
            </a>
          </div>
        </div>

        {/* Right Column: Google Maps Frame */}
        <div className="w-full max-w-[620px] justify-self-center lg:justify-self-end aspect-[4/3] rounded-xl border border-[#d8a856]/40 overflow-hidden bg-[#0d0906] shadow-[0_24px_64px_rgba(0,0,0,0.7)] group">
          <iframe
            className="w-full h-full border-0 filter contrast-[1.08] saturate-[0.8] hover:contrast-100 hover:saturate-100 transition-all duration-300"
            title="Map: SMK Negeri 8 Jakarta"
            src={venueMapUrl}
            allowFullScreen={true}
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
          />
        </div>
      </div>
    </section>
  )
}
