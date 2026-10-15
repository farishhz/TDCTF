"use client"

import React from "react"
import Image from "next/image"
import { motion } from "framer-motion"
import { ShieldCheck, Code2, Users2, Mail, ExternalLink, Sparkles } from "lucide-react"
import { TDCTF } from "@/_vars/const"

export default function PinakaOrganizers() {
  return (
    <section id="organizers" className="relative w-full py-20 sm:py-28 px-4 sm:px-6 lg:px-8 scroll-mt-24">
      {/* Background Ambience */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-amber-600/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Heading */}
        <div className="text-center mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-950/40 border border-amber-500/30 mb-3">
            <span className="font-cinzel text-xs tracking-[0.25em] text-amber-300 font-bold uppercase">
              III. ALLIANCE &amp; PATRONAGE
            </span>
          </div>
          <h2 className="font-cinzel text-3xl sm:text-5xl font-black tracking-widest text-gold-gradient uppercase mb-4">
            ORGANIZERS &amp; PARTNERS
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-amber-400 to-transparent mx-auto mb-4" />
          <p className="font-garamond italic text-base sm:text-xl text-amber-200/80 max-w-2xl mx-auto">
            Dipelopori oleh institusi vokasi unggulan untuk memperkuat benteng pertahanan digital generasi penerus bangsa.
          </p>
        </div>

        {/* Featured Primary Organizer Card */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative max-w-4xl mx-auto mb-10"
        >
          <div className="relative p-8 sm:p-12 rounded-3xl bg-gradient-to-b from-[#140e09]/95 to-[#080503]/98 border border-amber-500/40 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.9),0_0_40px_rgba(212,163,52,0.15)] flex flex-col md:flex-row items-center gap-8 md:gap-12">
            {/* Top Corner Jewels */}
            <div className="absolute -top-1.5 -left-1.5 w-3 h-3 bg-amber-300 rounded-sm rotate-45 border border-amber-600 shadow-[0_0_8px_#ffd700]" />
            <div className="absolute -top-1.5 -right-1.5 w-3 h-3 bg-amber-300 rounded-sm rotate-45 border border-amber-600 shadow-[0_0_8px_#ffd700]" />
            <div className="absolute -bottom-1.5 -left-1.5 w-3 h-3 bg-amber-300 rounded-sm rotate-45 border border-amber-600 shadow-[0_0_8px_#ffd700]" />
            <div className="absolute -bottom-1.5 -right-1.5 w-3 h-3 bg-amber-300 rounded-sm rotate-45 border border-amber-600 shadow-[0_0_8px_#ffd700]" />

            {/* Logo Crest Container */}
            <div className="relative flex-shrink-0 flex flex-col items-center">
              <div className="relative w-32 h-32 sm:w-40 sm:h-40 rounded-full bg-gradient-to-b from-amber-500/20 to-black/80 p-3 border-2 border-amber-500/60 shadow-[0_0_35px_rgba(212,163,52,0.4)] flex items-center justify-center">
                <Image
                  src="/assets/smkn8logo.png"
                  alt="SMK Negeri 8 Jakarta Official Crest"
                  width={130}
                  height={130}
                  priority
                  className="object-contain drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)] hover:scale-105 transition-transform duration-300"
                />
              </div>
              <span className="font-cinzel text-[10px] tracking-widest text-amber-400 font-bold mt-3 uppercase">
                ESTABLISHED INSTITUTION
              </span>
            </div>

            {/* Content Details */}
            <div className="flex-1 text-center md:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-950/60 border border-amber-500/40 mb-3">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span className="font-cinzel text-[10px] font-bold tracking-widest text-amber-300 uppercase">
                  PRIMARY ORGANIZER &amp; HOST
                </span>
              </div>
              <h3 className="font-cinzel text-2xl sm:text-3xl font-black tracking-wide text-gold-gradient uppercase mb-3">
                VOCATIONAL HIGH SCHOOL 8, JAKARTA
              </h3>
              <p className="font-garamond italic text-sm sm:text-base text-amber-200/90 mb-4 font-normal">
                SMK Negeri 8 Jakarta — Pelopor pendidikan kejuruan berprestasi nasional yang berkomitmen melahirkan praktisi dan analis pertahanan siber terdepan di Indonesia.
              </p>
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 pt-1">
                <span className="px-3 py-1 rounded-full bg-black/60 border border-amber-800/40 text-[11px] font-mono text-amber-300">
                  📍 Jakarta Selatan, Indonesia
                </span>
                <span className="px-3 py-1 rounded-full bg-black/60 border border-amber-800/40 text-[11px] font-mono text-amber-300">
                  🏛️ Sekolah Menengah Kejuruan Negeri 8
                </span>
                <span className="px-3 py-1 rounded-full bg-black/60 border border-amber-800/40 text-[11px] font-mono text-amber-300">
                  🛡️ Cyber Defense Vanguard
                </span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* 2 Sub-Cards: Tech Architect & Call for Community/Sponsors */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 max-w-4xl mx-auto">
          {/* Platform Architect */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="p-6 sm:p-8 rounded-2xl bg-[#0e0906]/90 pinaka-card-border flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-500/40 flex items-center justify-center text-amber-300">
                  <Code2 className="w-5 h-5" />
                </div>
                <div>
                  <span className="font-cinzel text-[10px] tracking-widest text-amber-400 font-bold block uppercase">
                    ENGINEERING &amp; CORE
                  </span>
                  <h4 className="font-cinzel text-lg font-bold text-amber-100">
                    Tenka Developer / TDCTF
                  </h4>
                </div>
              </div>
              <p className="text-xs text-amber-200/70 leading-relaxed font-sans mb-4">
                Platform TDCTF diarsiteki dengan mesin orkestrasi container aman, sistem anti-cheat real-time, dynamic scoring formula, dan integrasi scoreboard kompetitif.
              </p>
            </div>
            <div className="pt-2 border-t border-amber-900/30 flex items-center justify-between">
              <span className="text-[11px] font-mono text-amber-300/80">Author: Alfarisi Azmir</span>
              <a
                href={TDCTF.tdctf_github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-cinzel text-xs text-amber-400 hover:text-amber-200 transition-colors"
              >
                <span>REPOSITORY</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </motion.div>

          {/* Call for Sponsors & Community Partners */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="p-6 sm:p-8 rounded-2xl bg-[#0e0906]/90 pinaka-card-border flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-500/40 flex items-center justify-center text-amber-300">
                  <Users2 className="w-5 h-5" />
                </div>
                <div>
                  <span className="font-cinzel text-[10px] tracking-widest text-amber-400 font-bold block uppercase">
                    PATRONAGE &amp; COMMUNITY
                  </span>
                  <h4 className="font-cinzel text-lg font-bold text-amber-100">
                    Become a Partner / Sponsor
                  </h4>
                </div>
              </div>
              <p className="text-xs text-amber-200/70 leading-relaxed font-sans mb-4">
                Bergabunglah sebagai mitra resmi atau sponsor TDCTF bersama SMK Negeri 8 Jakarta untuk mendukung edukasi keamanan siber dan pemberdayaan talenta muda Indonesia.
              </p>
            </div>
            <div className="pt-2 border-t border-amber-900/30 flex items-center justify-between">
              <span className="text-[11px] font-mono text-amber-300/80">Open for Partnership</span>
              <a
                href="mailto:contact@alfarisiazmir.my.id?subject=TDCTF%20Sponsorship%20Proposal"
                className="inline-flex items-center gap-1.5 font-cinzel text-xs font-bold text-amber-300 hover:text-amber-100 transition-colors px-3 py-1 rounded-full bg-amber-950/60 border border-amber-600/40"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>HUBUNGI PANITIA</span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
