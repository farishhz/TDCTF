"use client"

import React from "react"
import { motion } from "framer-motion"
import { Mail, MessageSquare, Github, Globe, Shield, Terminal } from "lucide-react"
import { TDCTF } from "@/_vars/const"
import { useSystemSettings } from "@/shared/contexts/SystemSettingsContext"

export default function PinakaContact() {
  const { settings } = useSystemSettings()
  const discordLink = settings.discord_link || TDCTF.tdctf_discord

  return (
    <section id="contact" className="relative w-full py-20 sm:py-28 px-4 sm:px-6 lg:px-8 scroll-mt-24">
      {/* Background Ambience */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-amber-600/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto">
        {/* Section Heading */}
        <div className="text-center mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-950/40 border border-amber-500/30 mb-3">
            <span className="font-cinzel text-xs tracking-[0.25em] text-amber-300 font-bold uppercase">
              V. COMMUNICATIONS &amp; CITADEL
            </span>
          </div>
          <h2 className="font-cinzel text-3xl sm:text-5xl font-black tracking-widest text-gold-gradient uppercase mb-4">
            CONNECT WITH THE CITADEL
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-amber-400 to-transparent mx-auto mb-4" />
          <p className="font-garamond italic text-base sm:text-xl text-amber-200/80 max-w-2xl mx-auto">
            Saluran resmi koordinasi, diskusi taktis sesama peretas, dan informasi pengumuman panitia pelaksana.
          </p>
        </div>

        {/* 3 Channels Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {/* Discord Citadel */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="p-7 rounded-2xl bg-[#0f0a06]/95 pinaka-card-border flex flex-col justify-between text-center items-center group"
          >
            <div className="flex flex-col items-center">
              <div className="w-14 h-14 rounded-2xl bg-[#5865F2]/15 border border-[#5865F2]/40 flex items-center justify-center text-[#5865F2] group-hover:scale-110 transition-transform mb-4 shadow-[0_0_20px_rgba(88,101,242,0.25)]">
                <MessageSquare className="w-7 h-7" />
              </div>
              <h3 className="font-cinzel text-lg font-bold text-amber-100 mb-2">
                DISCORD SERVER
              </h3>
              <p className="text-xs text-amber-200/70 leading-relaxed font-sans mb-6">
                Pusat komunikasi real-time, pengumuman First Blood, koordinasi panitia, dan sesi tanya jawab kompetisi.
              </p>
            </div>
            <a
              href={discordLink}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2.5 px-4 rounded-xl font-cinzel text-xs font-bold tracking-wider text-white bg-gradient-to-r from-[#5865F2] to-[#4752c4] hover:brightness-110 shadow-md transition-all"
            >
              JOIN DISCORD ARENA
            </a>
          </motion.div>

          {/* Email Committee */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="p-7 rounded-2xl bg-[#0f0a06]/95 pinaka-card-border flex flex-col justify-between text-center items-center group"
          >
            <div className="flex flex-col items-center">
              <div className="w-14 h-14 rounded-2xl bg-amber-500/15 border border-amber-500/40 flex items-center justify-center text-amber-300 group-hover:scale-110 transition-transform mb-4 shadow-[0_0_20px_rgba(212,175,55,0.25)]">
                <Mail className="w-7 h-7" />
              </div>
              <h3 className="font-cinzel text-lg font-bold text-amber-100 mb-2">
                OFFICIAL INQUIRY
              </h3>
              <p className="text-xs text-amber-200/70 leading-relaxed font-sans mb-6">
                Pertanyaan resmi mengenai kepanitiaan SMKN 8 Jakarta, sponsorship, verifikasi sertifikat, atau pengajuan banding.
              </p>
            </div>
            <a
              href="mailto:contact@alfarisiazmir.my.id"
              className="w-full py-2.5 px-4 rounded-xl font-cinzel text-xs font-bold tracking-wider text-amber-100 bg-amber-950/60 border border-amber-500/40 hover:border-amber-400 hover:bg-amber-900/60 shadow-md transition-all"
            >
              SEND DIRECT EMAIL
            </a>
          </motion.div>

          {/* Platform Repo & Tech */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="p-7 rounded-2xl bg-[#0f0a06]/95 pinaka-card-border flex flex-col justify-between text-center items-center group"
          >
            <div className="flex flex-col items-center">
              <div className="w-14 h-14 rounded-2xl bg-zinc-800/60 border border-amber-500/30 flex items-center justify-center text-amber-200 group-hover:scale-110 transition-transform mb-4 shadow-[0_0_20px_rgba(255,255,255,0.1)]">
                <Github className="w-7 h-7" />
              </div>
              <h3 className="font-cinzel text-lg font-bold text-amber-100 mb-2">
                OPEN ECOSYSTEM
              </h3>
              <p className="text-xs text-amber-200/70 leading-relaxed font-sans mb-6">
                Kode sumber platform, update rilis arsitektur, laporan kontribusi, dan dokumentasi API Tenka Developer.
              </p>
            </div>
            <a
              href={TDCTF.tdctf_github}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2.5 px-4 rounded-xl font-cinzel text-xs font-bold tracking-wider text-amber-100 bg-amber-950/60 border border-amber-500/40 hover:border-amber-400 hover:bg-amber-900/60 shadow-md transition-all"
            >
              VIEW ON GITHUB
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
