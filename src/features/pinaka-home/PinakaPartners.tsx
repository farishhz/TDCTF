"use client"

import React, { useState, useEffect, useMemo } from "react"
import Image from "next/image"
import { motion } from "framer-motion"
import { Shield, Sparkles, Mail, ExternalLink, Handshake } from "lucide-react"
import {
  SponsorService,
  type Sponsor,
} from "@/features/sponsors/services/sponsor.service"

interface PartnerItem {
  id?: string
  name: string
  url?: string
  logo: string
  tier?: string
}

// =========================================================================
// DEFAULT / DEMO PARTNER ASSETS
// (Disimpan di codebase sesuai permintaan, tetapi DI-DISABLE agar sistem
// hanya menggunakan data sponsor resmi milik Anda sendiri dari Supabase)
// =========================================================================
const USE_DEFAULT_FALLBACK = false // <-- Set to true jika ingin mengaktifkan kembali

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const DEMO_FALLBACK_PARTNERS: PartnerItem[] = [
  {
    name: "Altered Security",
    url: "https://alteredsecurity.com",
    logo: "/assets/sponsor-altered-security-RK_LYZ_M.webp",
  },
  {
    name: "CWL / CyberWarFare Labs",
    url: "https://cyberwarfare.live",
    logo: "/assets/sponsor-cwl-cyberwarfare-labs-DtEGndhY.webp",
  },
  {
    name: "KnightSquad",
    url: "https://knightsquad.academy",
    logo: "/assets/sponsor-knightsquad-BfXVAxjG.webp",
  },
  {
    name: "XSS Rat",
    url: "https://thexssrat.gumroad.com",
    logo: "/assets/sponsor-xss-rat-DnMfe2m3.webp",
  },
  {
    name: "MetaCTF / Skillbit",
    url: "https://skillbit.com",
    logo: "/assets/sponsor-metactf-skillbit-BIXc30t1.webp",
  },
  {
    name: "BlackPerl DFIR",
    url: "https://blackperldfir.com",
    logo: "/assets/sponsor-blackperl-dfir-Nd77VOFw.webp",
  },
  {
    name: "Cyberinfoga",
    url: "https://cyberinfoga.com",
    logo: "/assets/sponsor-cyberinfoga-BdusX7RB.webp",
  },
  {
    name: "ThunderCipher",
    url: "https://thundercipher.in",
    logo: "/assets/sponsor-thundercipher-CMlHBLp3.webp",
  },
  {
    name: "CyberHx",
    url: "https://www.cyberhx.com",
    logo: "/assets/sponsor-cyberhx-CbtQvptY.webp",
  },
]

export default function PinakaPartners() {
  const [cmsSponsors, setCmsSponsors] = useState<Sponsor[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let isMounted = true
    const fetchSponsors = async () => {
      try {
        const data = await SponsorService.getActiveSponsors()
        if (isMounted) setCmsSponsors(data)
      } catch (err) {
        console.error("Failed to load sponsors from Supabase:", err)
      } finally {
        if (isMounted) setLoading(false)
      }
    }
    fetchSponsors()
    return () => {
      isMounted = false
    }
  }, [])

  // Menggunakan HANYA data sponsor sendiri dari Supabase
  const activePartners: PartnerItem[] = useMemo(() => {
    const fromCms: PartnerItem[] = cmsSponsors.map((s) => ({
      id: s.id,
      name: s.name,
      url: s.website_url || undefined,
      logo: s.logo_url,
      tier: s.tier,
    }))

    if (fromCms.length > 0) return fromCms
    if (USE_DEFAULT_FALLBACK) return DEMO_FALLBACK_PARTNERS
    return []
  }, [cmsSponsors])

  // Identifikasi sponsor berstatus Top/Title untuk ditampilkan di kartu khusus jika ada di Supabase
  const featuredSponsors = useMemo(() => {
    return activePartners.filter(
      (p) =>
        p.tier?.toLowerCase().includes("title") ||
        p.tier?.toLowerCase().includes("institutional") ||
        p.tier?.toLowerCase().includes("platinum") ||
        p.tier?.toLowerCase().includes("gold")
    )
  }, [activePartners])

  // Track marquee
  const track1 = activePartners
  const track2 = [...activePartners].reverse()

  return (
    <section
      id="partners"
      className="relative w-full overflow-hidden"
      style={{
        scrollMarginTop: "110px",
        paddingTop: "clamp(96px, 12vh, 150px)",
        paddingBottom: "clamp(64px, 8vw, 120px)",
        paddingLeft: "clamp(20px, 5vw, 64px)",
        paddingRight: "clamp(20px, 5vw, 64px)",
      }}
      aria-label="Official Partners & Sponsors"
    >
      <div
        className="mx-auto"
        style={{
          width: "min(100%, 1280px)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {/* ——— SECTION HEADING ——— */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{
            textAlign: "center",
            marginBottom: "clamp(36px, 5vw, 56px)",
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 14,
              fontFamily: "'Cinzel', serif",
              fontSize: "clamp(12px, 1.1vw, 15px)",
              letterSpacing: "0.32em",
              textTransform: "uppercase",
              color: "#d8a856",
              marginBottom: 12,
            }}
          >
            <span
              style={{
                width: 36,
                height: 1,
                background: "linear-gradient(90deg, transparent, #d8a856)",
              }}
            />
            ALLIES OF THE ARENA
            <span
              style={{
                width: 36,
                height: 1,
                background: "linear-gradient(90deg, #d8a856, transparent)",
              }}
            />
          </div>

          <h2
            style={{
              fontFamily: "'Cinzel', serif",
              fontWeight: 700,
              fontSize: "clamp(26px, 4.2vw, 48px)",
              lineHeight: 1.15,
              color: "#efe6d8",
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              margin: "0 0 14px",
            }}
          >
            OFFICIAL PARTNERS &amp; SPONSORS
          </h2>

          <p
            style={{
              fontFamily: "'EB Garamond', serif",
              fontStyle: "italic",
              fontSize: "clamp(16px, 1.3vw, 20px)",
              color: "#a89880",
              maxWidth: 680,
              margin: 0,
              lineHeight: 1.6,
              textAlign: "center",
            }}
          >
            Institusi, korporasi teknologi, dan mitra strategis penopang ekosistem kompetisi keamanan siber TDCTF.
          </p>
        </motion.div>

        {/* ——— LEAD CARD: HOST & ORGANISER (SMKN 8 JAKARTA) ——— */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="w-full flex justify-center"
          style={{ marginBottom: "clamp(32px, 4.5vw, 52px)" }}
        >
          <div
            className="group relative"
            style={{
              width: "min(100%, 640px)",
              padding: "clamp(28px, 4vw, 44px) clamp(24px, 4vw, 48px)",
              borderRadius: "20px",
              background:
                "linear-gradient(180deg, rgba(20, 14, 8, 0.94) 0%, rgba(10, 7, 4, 0.98) 100%)",
              border: "1px solid rgba(216, 168, 86, 0.35)",
              boxShadow:
                "0 18px 45px rgba(0, 0, 0, 0.85), inset 0 1px 0 rgba(216, 168, 86, 0.25)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              textAlign: "center",
              gap: 16,
              transition: "transform 0.25s ease, border-color 0.25s ease",
            }}
          >
            {/* Tag Badge */}
            <span
              style={{
                fontFamily: "'Cinzel', serif",
                fontSize: "12px",
                letterSpacing: "0.26em",
                textTransform: "uppercase",
                color: "#ffd282",
                border: "1px solid rgba(216, 168, 86, 0.4)",
                borderRadius: "8px",
                padding: "4px 14px",
                background: "rgba(216, 168, 86, 0.12)",
                boxShadow: "0 2px 10px rgba(0,0,0,0.4)",
              }}
            >
              HOST &amp; ORGANISER
            </span>

            {/* Emblem SMKN 8 Jakarta */}
            <div
              className="relative flex items-center justify-center my-2"
              style={{
                width: 104,
                height: 104,
                borderRadius: "50%",
                background: "rgba(6, 4, 2, 0.85)",
                border: "1px solid rgba(216, 168, 86, 0.4)",
                padding: 12,
                boxShadow: "0 0 28px rgba(216, 168, 86, 0.25)",
              }}
            >
              <Image
                src="/assets/smkn8logo.png"
                alt="SMKN 8 Jakarta"
                width={80}
                height={80}
                priority
                className="object-contain"
                style={{
                  filter: "drop-shadow(0 0 14px rgba(216, 168, 86, 0.4))",
                }}
              />
            </div>

            {/* Title & Description */}
            <h3
              style={{
                fontFamily: "'Cinzel', serif",
                fontSize: "clamp(20px, 2.4vw, 26px)",
                fontWeight: 700,
                color: "#ffe6ad",
                letterSpacing: "0.06em",
                margin: 0,
                textTransform: "uppercase",
              }}
            >
              SMK NEGERI 8 JAKARTA
            </h3>

            <p
              style={{
                fontFamily: "'EB Garamond', serif",
                fontSize: "clamp(15px, 1.1vw, 17px)",
                color: "#a89880",
                margin: 0,
                maxWidth: 480,
                lineHeight: 1.5,
              }}
            >
              Vocational High School 8, Jakarta — Lembaga pendidikan vokasi terkemuka di Jakarta Selatan, penyelenggara resmi TDCTF 2026.
            </p>
          </div>
        </motion.div>

        {/* ——— FEATURED SPONSORS FROM SUPABASE (Jika ada di CMS) ——— */}
        {featuredSponsors.length > 0 && (
          <div
            className="w-full flex flex-wrap items-stretch justify-center"
            style={{
              gap: "clamp(16px, 2.4vw, 28px)",
              marginBottom: "clamp(36px, 4.5vw, 56px)",
              paddingBottom: "clamp(28px, 3.5vw, 44px)",
              borderBottom: "1px solid rgba(216, 168, 86, 0.14)",
            }}
          >
            {featuredSponsors.map((sponsor, idx) => (
              <motion.a
                key={sponsor.id || `feat-${idx}`}
                href={sponsor.url || "#"}
                target={sponsor.url ? "_blank" : undefined}
                rel="noreferrer noopener"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                style={{
                  flex: "1 1 280px",
                  maxWidth: "480px",
                  padding: "clamp(20px, 3vw, 28px)",
                  borderRadius: "16px",
                  background:
                    "linear-gradient(180deg, rgba(20, 14, 8, 0.85) 0%, rgba(10, 7, 4, 0.92) 100%)",
                  border: "1px solid rgba(216, 168, 86, 0.25)",
                  boxShadow: "0 12px 30px rgba(0, 0, 0, 0.6)",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 16,
                  textDecoration: "none",
                  transition:
                    "transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease",
                }}
                className="hover:-translate-y-1 hover:border-[#d8a856]/60"
              >
                <span
                  style={{
                    fontFamily: "'Cinzel', serif",
                    fontSize: "11px",
                    letterSpacing: "0.22em",
                    textTransform: "uppercase",
                    color: "#d8a856",
                    border: "1px solid rgba(216, 168, 86, 0.3)",
                    borderRadius: "6px",
                    padding: "3px 10px",
                    background: "rgba(10, 7, 3, 0.4)",
                  }}
                >
                  {sponsor.tier || "OFFICIAL ALLY"}
                </span>

                <div
                  style={{
                    width: "100%",
                    height: 80,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    padding: "8px 16px",
                    borderRadius: "12px",
                    background: "rgba(255, 255, 255, 0.03)",
                    border: "1px solid rgba(216, 168, 86, 0.15)",
                  }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={sponsor.logo}
                    alt={sponsor.name}
                    style={{
                      maxHeight: "100%",
                      maxWidth: "100%",
                      objectFit: "contain",
                    }}
                  />
                </div>

                <span
                  style={{
                    fontFamily: "'Cinzel', serif",
                    fontSize: "15px",
                    color: "#efe6d8",
                    fontWeight: 600,
                    letterSpacing: "0.06em",
                  }}
                >
                  {sponsor.name}
                </span>
              </motion.a>
            ))}
          </div>
        )}

        {/* ——— MARQUEE ROLLING (Jika ada sponsor di Supabase) ——— */}
        {activePartners.length > 0 ? (
          <div
            className="tdctf-marquee-viewport"
            style={{
              ["--marquee-duration" as any]: `${Math.max(20, activePartners.length * 4)}s`,
              marginBottom: "clamp(36px, 5vw, 56px)",
            }}
          >
            {/* TRACK 1: Forward */}
            <div className="tdctf-marquee-track">
              {[...track1, ...track1, ...track1, ...track1].map((partner, idx) => (
                <a
                  key={`t1-${partner.name}-${idx}`}
                  href={partner.url || "#"}
                  target={partner.url ? "_blank" : undefined}
                  rel="noreferrer noopener"
                  className="tdctf-logo-tile"
                  aria-label={partner.name}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={partner.logo}
                    alt={partner.name}
                    className="tdctf-logo-img"
                    loading="lazy"
                  />
                </a>
              ))}
            </div>

            {/* TRACK 2: Reverse */}
            <div className="tdctf-marquee-track" data-dir="reverse">
              {[...track2, ...track2, ...track2, ...track2].map((partner, idx) => (
                <a
                  key={`t2-${partner.name}-${idx}`}
                  href={partner.url || "#"}
                  target={partner.url ? "_blank" : undefined}
                  rel="noreferrer noopener"
                  className="tdctf-logo-tile"
                  aria-label={partner.name}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={partner.logo}
                    alt={partner.name}
                    className="tdctf-logo-img"
                    loading="lazy"
                  />
                </a>
              ))}
            </div>
          </div>
        ) : (
          /* ——— EMPTY STATE (Jika Supabase belum diisi sponsor, tampil rapi & elegan) ——— */
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            style={{
              width: "min(100%, 720px)",
              padding: "clamp(24px, 3.5vw, 36px) clamp(20px, 4vw, 40px)",
              borderRadius: "16px",
              background: "rgba(20, 14, 8, 0.65)",
              border: "1px dashed rgba(216, 168, 86, 0.3)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              textAlign: "center",
              gap: 12,
              marginBottom: "clamp(36px, 5vw, 56px)",
            }}
          >
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: "50%",
                background: "rgba(216, 168, 86, 0.12)",
                border: "1px solid rgba(216, 168, 86, 0.35)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#ffd282",
              }}
            >
              <Handshake className="w-5 h-5" />
            </div>
            <h4
              style={{
                fontFamily: "'Cinzel', serif",
                fontSize: "18px",
                fontWeight: 600,
                color: "#ffe6ad",
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                margin: 0,
              }}
            >
              THE ROSTER OF ALLIANCE IS OPEN
            </h4>
            <p
              style={{
                fontFamily: "'EB Garamond', serif",
                fontSize: "15px",
                color: "#a89880",
                margin: 0,
                maxWidth: 520,
                lineHeight: 1.6,
              }}
            >
              Slot kemitraan dan sponsorship resmi TDCTF 2026 terbuka untuk institusi, industri pertahanan siber, dan korporasi teknologi. Mitra yang ditambahkan melalui CMS admin akan otomatis tampil terhormat di sini.
            </p>
          </motion.div>
        )}

        {/* ——— CTA BLOCK: CENTERED & NEAT ——— */}
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            paddingTop: "clamp(28px, 3.5vw, 42px)",
            borderTop: "1px solid rgba(216, 168, 86, 0.18)",
            gap: 10,
          }}
        >
          <p
            style={{
              fontFamily: "'Cinzel', serif",
              letterSpacing: "0.28em",
              textTransform: "uppercase",
              fontSize: "clamp(17px, 1.8vw, 22px)",
              color: "#ffd282",
              margin: 0,
              textAlign: "center",
            }}
          >
            LOOKING FOR SPONSORS
          </p>

          <p
            style={{
              fontFamily: "'EB Garamond', serif",
              fontSize: "clamp(15px, 1.2vw, 18px)",
              color: "#a89880",
              margin: 0,
              textAlign: "center",
            }}
          >
            Support the arena. Fuel the next generation of cyber defenders.
          </p>

          <a
            href="mailto:contact@smkn8jakarta.sch.id?subject=TDCTF%20Partnership%20Inquiry"
            style={{
              marginTop: 10,
              padding: "13px 30px",
              fontFamily: "'Cinzel', serif",
              fontSize: "14px",
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "#1a1206",
              background: "linear-gradient(180deg, #e7c078, #c99a54)",
              borderRadius: "8px",
              textDecoration: "none",
              fontWeight: 700,
              boxShadow: "0 6px 20px rgba(201, 154, 84, 0.25)",
              display: "inline-block",
              transition: "transform 0.2s ease, box-shadow 0.2s ease",
            }}
            className="hover:-translate-y-0.5 hover:shadow-[0_10px_28px_rgba(201,154,84,0.4)]"
          >
            PARTNER WITH TDCTF
          </a>
        </div>
      </div>

      {/* ——— MARQUEE & TILE STYLES ——— */}
      <style jsx>{`
        /* Marquee Viewport */
        .tdctf-marquee-viewport {
          overflow: hidden;
          width: 100%;
          display: flex;
          flex-direction: column;
          row-gap: clamp(14px, 2vw, 22px);
          -webkit-mask-image: linear-gradient(90deg, transparent 0, #000 8%, #000 92%, transparent 100%);
          mask-image: linear-gradient(90deg, transparent 0, #000 8%, #000 92%, transparent 100%);
        }
        .tdctf-marquee-track {
          display: flex;
          align-items: center;
          width: max-content;
          gap: clamp(18px, 3vw, 42px);
          animation: tdctfMarqueeScroll var(--marquee-duration, 28s) linear infinite;
        }
        .tdctf-marquee-track[data-dir="reverse"] {
          animation-direction: reverse;
        }
        .tdctf-marquee-viewport:hover .tdctf-marquee-track {
          animation-play-state: paused;
        }
        @keyframes tdctfMarqueeScroll {
          0% {
            transform: translate(0);
          }
          100% {
            transform: translate(-50%);
          }
        }

        /* Logo Tiles */
        .tdctf-logo-tile {
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          width: clamp(84px, 7.5vw, 108px);
          height: clamp(84px, 7.5vw, 108px);
          padding: 12px;
          border-radius: 18px;
          background: rgba(239, 230, 216, 0.04);
          border: 1px solid rgba(216, 168, 86, 0.16);
          transition: transform 0.25s ease, border-color 0.25s ease, background 0.25s ease;
        }
        .tdctf-logo-tile:hover {
          transform: translateY(-3px);
          border-color: rgba(216, 168, 86, 0.45);
          background: rgba(239, 230, 216, 0.08);
        }
        .tdctf-logo-img {
          width: 100%;
          height: 100%;
          object-fit: contain;
          border-radius: 8px;
        }
      `}</style>
    </section>
  )
}
