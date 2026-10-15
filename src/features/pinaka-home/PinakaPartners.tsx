"use client"

import React, { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import { Shield, Sparkles, Mail, ExternalLink, Handshake } from "lucide-react"
import {
  SponsorService,
  type Sponsor,
  SPONSOR_TIERS,
} from "@/features/sponsors/services/sponsor.service"

export default function PinakaPartners() {
  const [sponsors, setSponsors] = useState<Sponsor[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let isMounted = true
    const fetchSponsors = async () => {
      try {
        const data = await SponsorService.getActiveSponsors()
        if (isMounted) setSponsors(data)
      } catch (err) {
        console.error("Failed to load sponsors:", err)
      } finally {
        if (isMounted) setLoading(false)
      }
    }
    fetchSponsors()
    return () => {
      isMounted = false
    }
  }, [])

  // Group sponsors by tier
  const tierOrder = SPONSOR_TIERS
  const groupedSponsors: Record<string, Sponsor[]> = {}
  for (const s of sponsors) {
    const tier = s.tier || "Official Partner"
    if (!groupedSponsors[tier]) groupedSponsors[tier] = []
    groupedSponsors[tier].push(s)
  }

  return (
    <section
      id="partners"
      className="relative w-full py-24 sm:py-32 px-4 sm:px-6 lg:px-12 scroll-mt-24 overflow-hidden"
    >
      {/* Background Ambience */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-[radial-gradient(circle,rgba(216,168,86,0.08)_0%,transparent_70%)] blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Heading */}
        <div className="text-center mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-black/60 border border-[#d8a856]/35 mb-3">
            <Handshake className="w-3.5 h-3.5 text-[#ffd282]" />
            <span className="font-cinzel text-xs tracking-[0.28em] text-[#ffe6ad] font-bold uppercase">
              ALLIES OF THE ARENA
            </span>
          </div>

          <h2 className="font-cinzel text-3xl sm:text-5xl font-bold tracking-wide text-[#ffe6ad] uppercase leading-tight drop-shadow-md mb-3">
            OFFICIAL PARTNERS &amp; SPONSORS
          </h2>

          <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-[#d8a856] to-transparent mx-auto mb-4" />

          <p className="font-garamond italic text-base sm:text-xl text-[#cfc2ad] max-w-2xl mx-auto">
            Institusi, korporasi keamanan siber, dan komunitas strategis yang bersekutu memperkuat ekosistem talenta pertahanan digital.
          </p>
        </div>

        {/* PRIMARY HOST / INSTITUTION CARD (SMKN 8 JAKARTA) */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative max-w-3xl mx-auto mb-16"
        >
          <div className="relative p-6 sm:p-8 rounded-2xl bg-[#0f0a06]/95 border border-[#d8a856]/40 shadow-[0_15px_35px_rgba(0,0,0,0.8)] flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left">
            {/* Inner Border Frame */}
            <div className="absolute inset-[3px] rounded-[13px] border border-[#d8a856]/20 pointer-events-none" />

            {/* SMKN 8 Emblem */}
            <div className="relative flex-shrink-0 w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-black/80 border-2 border-[#d8a856]/60 p-2 shadow-[0_0_25px_rgba(216,168,86,0.3)] flex items-center justify-center">
              <Image
                src="/assets/smkn8logo.png"
                alt="SMKN 8 Jakarta Logo"
                width={80}
                height={80}
                className="object-contain"
              />
            </div>

            {/* Info */}
            <div className="flex-1">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#d8a856]/15 border border-[#d8a856]/30 mb-2">
                <Sparkles className="w-3 h-3 text-[#ffd282]" />
                <span className="font-cinzel text-[9.5px] font-bold tracking-widest text-[#ffd282] uppercase">
                  HOST &amp; ORGANISER
                </span>
              </div>
              <h3 className="font-cinzel text-xl sm:text-2xl font-bold text-[#ffe6ad] uppercase mb-1">
                VOCATIONAL HIGH SCHOOL 8, JAKARTA
              </h3>
              <p className="text-xs sm:text-sm text-[#cfc2ad]/80 font-garamond leading-relaxed">
                SMK Negeri 8 Jakarta — Pelopor pendidikan vokasi terkemuka di Jakarta Selatan yang menaungi penyelenggaraan TDCTF.
              </p>
            </div>
          </div>
        </motion.div>

        {/* DYNAMIC SPONSORS OR ELEGANT EMPTY STATE */}
        {sponsors.length === 0 ? (
          /* ========================================================= */
          /* EMPTY STATE (Allies of the Arena is currently open)       */
          /* ========================================================= */
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative max-w-4xl mx-auto"
          >
            <div className="relative p-10 sm:p-14 rounded-3xl bg-gradient-to-b from-[#140e08]/90 via-[#0a0704]/95 to-[#060402] border border-[#d8a856]/30 shadow-[0_20px_50px_rgba(0,0,0,0.85)] text-center flex flex-col items-center">
              {/* Corner Jewels */}
              <div className="absolute -top-1.5 -left-1.5 w-3 h-3 bg-[#ffd282] rounded-sm rotate-45 border border-[#d8a856]" />
              <div className="absolute -top-1.5 -right-1.5 w-3 h-3 bg-[#ffd282] rounded-sm rotate-45 border border-[#d8a856]" />
              <div className="absolute -bottom-1.5 -left-1.5 w-3 h-3 bg-[#ffd282] rounded-sm rotate-45 border border-[#d8a856]" />
              <div className="absolute -bottom-1.5 -right-1.5 w-3 h-3 bg-[#ffd282] rounded-sm rotate-45 border border-[#d8a856]" />

              {/* Seal Icon */}
              <div className="w-16 h-16 rounded-full bg-[#d8a856]/10 border border-[#d8a856]/40 flex items-center justify-center text-[#ffd282] mb-6 shadow-[0_0_25px_rgba(216,168,86,0.25)]">
                <Shield className="w-8 h-8" />
              </div>

              {/* Title */}
              <h3 className="font-cinzel text-xl sm:text-2xl font-bold tracking-wider text-[#ffe6ad] uppercase mb-3">
                THE ROSTER OF ALLIANCE IS OPEN
              </h3>

              {/* Description */}
              <p className="font-garamond italic text-base sm:text-lg text-[#cfc2ad] max-w-xl mb-6 leading-relaxed">
                Gerbang kemitraan dan sponsorship resmi TDCTF 2026 terbuka bagi korporasi teknologi, firma keamanan informasi, institusi pendidikan, dan media partner. Logo dan nama mitra yang didaftarkan melalui CMS akan ditampilkan secara terhormat di sini.
              </p>

              {/* CTA Action */}
              <div className="flex flex-wrap items-center justify-center gap-4">
                <a
                  href="mailto:contact@alfarisiazmir.my.id?subject=TDCTF%202026%20Sponsorship%20Proposal"
                  className="inline-flex items-center gap-2 font-cinzel text-xs font-bold tracking-wider text-black bg-gradient-to-r from-[#ffd282] to-[#d8a856] px-6 py-3 rounded-full hover:brightness-110 active:scale-95 transition-all shadow-[0_0_20px_rgba(216,168,86,0.4)]"
                >
                  <Mail className="w-4 h-4" />
                  <span>PROPOSE AN ALLIANCE / SPONSOR</span>
                </a>

                <Link
                  href="/admin/sponsors"
                  className="font-cinzel text-[11px] tracking-wider text-[#d8a856] hover:text-[#ffd282] px-4 py-2.5 rounded-full border border-[#d8a856]/30 bg-black/40 hover:bg-[#d8a856]/10 transition-colors"
                >
                  OPEN SPONSOR CMS
                </Link>
              </div>
            </div>
          </motion.div>
        ) : (
          /* ========================================================= */
          /* POPULATED SPONSORS (Grouped by Tier)                      */
          /* ========================================================= */
          <div className="space-y-12">
            {tierOrder.map((tierName) => {
              const list = groupedSponsors[tierName]
              if (!list || list.length === 0) return null

              return (
                <div key={tierName} className="flex flex-col items-center">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="h-[1px] w-8 bg-gradient-to-r from-transparent to-[#d8a856]/60" />
                    <span className="font-cinzel text-xs font-bold tracking-[0.25em] text-[#d8a856] uppercase">
                      {tierName}
                    </span>
                    <div className="h-[1px] w-8 bg-gradient-to-l from-transparent to-[#d8a856]/60" />
                  </div>

                  <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-8 max-w-5xl">
                    {list.map((sp) => (
                      <div
                        key={sp.id}
                        className="group relative p-4 sm:p-6 rounded-2xl bg-[#0f0a06]/90 border border-[#d8a856]/25 hover:border-[#d8a856]/70 transition-all duration-300 hover:scale-105 shadow-[0_10px_25px_rgba(0,0,0,0.6)] flex flex-col items-center justify-center min-w-[160px] sm:min-w-[200px]"
                      >
                        <div className="relative w-32 h-16 sm:w-40 sm:h-20 flex items-center justify-center">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={sp.logo_url}
                            alt={sp.name}
                            className="max-h-full max-w-full object-contain filter drop-shadow group-hover:brightness-110 transition-all"
                          />
                        </div>

                        <span className="font-cinzel text-xs font-semibold text-[#ffe6ad] mt-2 group-hover:text-white transition-colors">
                          {sp.name}
                        </span>

                        {sp.website_url && (
                          <a
                            href={sp.website_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[10px] text-[#d8a856] hover:text-[#ffd282] mt-1"
                          >
                            <span>VISIT</span>
                            <ExternalLink className="w-2.5 h-2.5" />
                          </a>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </section>
  )
}
