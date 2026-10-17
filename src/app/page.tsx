import type { Metadata } from "next"
import APP from "@/config"
import { BASE_URL } from "@/_vars/const"

import PinakaStage from "@/features/pinaka-home/PinakaStage"
import PinakaAbout from "@/features/pinaka-home/PinakaAbout"
import PinakaDomains from "@/features/pinaka-home/PinakaDomains"
import PinakaPartners from "@/features/pinaka-home/PinakaPartners"
import PinakaFaq from "@/features/pinaka-home/PinakaFaq"
import PinakaContact from "@/features/pinaka-home/PinakaContact"
import PinakaFooter from "@/features/pinaka-home/PinakaFooter"
import PinakaSoundtrack from "@/features/pinaka-home/PinakaSoundtrack"

export const metadata: Metadata = {
  description:
    "TDCTF 2026: Arena kompetisi Capture The Flag nasional yang diselenggarakan oleh SMK Negeri 8 Jakarta.",
  alternates: { canonical: BASE_URL },
  openGraph: {
    title: "TDCTF 2026 — Capture The Flag Platform & Cyber Arena | SMKN 8 Jakarta",
    description: "Where ancient strategy meets modern cybersecurity. Organised by Vocational High School 8, Jakarta.",
    url: BASE_URL,
    siteName: "TDCTF - Capture The Flag Platform",
    images: [{ url: `${BASE_URL}/${APP.image_preview}`, width: 1200, height: 630, alt: "TDCTF 2026" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "TDCTF 2026 — Capture The Flag Platform & Cyber Arena | SMKN 8 Jakarta",
    description: "Where ancient battle strategy meets modern cybersecurity excellence. Organised by Vocational High School 8, Jakarta.",
    images: [`${BASE_URL}/${APP.image_preview}`],
  },
}

export default function Home() {
  return (
    <>
      {/* Page root: NO overflow-x-hidden (breaks sticky). Instead use clip on inner sections. */}
      <div
        className="relative min-h-screen w-full bg-[#060402] text-[#efe6d8] -mt-14 selection:bg-amber-500/30 selection:text-amber-200"
      >
        {/* ================================================================ */}
        {/* STICKY STAGE — must be direct child of non-overflow-hidden parent */}
        {/* ================================================================ */}
        <PinakaStage />

        {/* ================================================================ */}
        {/* ABOUT SECTION — smooth dark transition from duel stage           */}
        {/* ================================================================ */}
        <div className="relative z-10 bg-[#060402]" style={{ overflow: "hidden" }}>
          {/* Top gradient fade from stage background */}
          <div
            className="pointer-events-none absolute top-0 left-0 right-0 z-[1]"
            style={{ height: "clamp(100px,16vh,200px)", background: "linear-gradient(180deg,rgba(6,4,2,0.65),transparent)" }}
          />
          <div className="relative z-[2]">
            <PinakaAbout />
          </div>
        </div>

        {/* ================================================================ */}
        {/* BATTLEFIELD CITADEL SECTIONS (DOMAINS → PARTNERS → FAQ)          */}
        {/* Exact pinakactf.com transition: clip-path: inset(0) with fixed bg */}
        {/* ================================================================ */}
        <div className="relative z-10 w-full" style={{ clipPath: "inset(0)" }}>
          {/* Fixed Citadel Background Portal */}
          <div className="fixed inset-0 pointer-events-none z-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/wheel-section-bg-C9zinTah.webp"
              alt="Battlefield Citadel"
              className="w-full h-full object-cover object-center"
              style={{
                opacity: 0.95,
                filter: "brightness(1.08) contrast(1.12) saturate(1.12)",
              }}
            />
            {/* Scrim matching pinakactf exact radial scrim (css.css line 910) */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "radial-gradient(ellipse at 30% 50%, rgba(6,4,2,0.28), rgba(6,4,2,0.44) 55%, rgba(6,4,2,0.68))",
              }}
            />
          </div>

          {/* Top gradient fade from About section */}
          <div
            className="pointer-events-none absolute top-0 left-0 right-0 z-[1]"
            style={{
              height: "clamp(160px,28vh,360px)",
              background: "linear-gradient(180deg,#060402,transparent)",
            }}
          />

          <main className="relative z-[2]">
            <PinakaDomains />
            <PinakaPartners />
            <PinakaFaq />
          </main>
        </div>

        {/* ================================================================ */}
        {/* CONTACT & FOOTER SECTION ("Get in Touch with the Organizers")    */}
        {/* Exact background transition using /assets/baclgroundchen.png     */}
        {/* ================================================================ */}
        <div className="relative z-10 w-full" style={{ clipPath: "inset(0)" }}>
          {/* Fixed Sunset Golden Temple Background Portal */}
          <div className="fixed inset-0 pointer-events-none z-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/baclgroundchen.png"
              alt="Sunset Golden Temple Citadel"
              className="w-full h-full object-cover object-bottom"
              style={{
                opacity: 0.75,
                filter: "brightness(0.95) contrast(1.1) saturate(1.15)",
              }}
            />
            {/* Scrim: gentle atmospheric radial blend */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "radial-gradient(ellipse at 50% 60%, rgba(6,4,2,0.4) 0%, rgba(6,4,2,0.7) 60%, rgba(6,4,2,0.92) 100%)",
              }}
            />
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "linear-gradient(180deg, #060402 0%, transparent 15%, rgba(6,4,2,0.5) 80%, #060402 100%)",
              }}
            />
          </div>

          {/* Top gradient fade from FAQ into Contact */}
          <div
            className="pointer-events-none absolute top-0 left-0 right-0 z-[1]"
            style={{
              height: "clamp(140px,22vh,300px)",
              background: "linear-gradient(180deg,#060402,transparent)",
            }}
          />

          <div className="relative z-[2]">
            <PinakaContact />
            <PinakaFooter />
          </div>
        </div>

        <PinakaSoundtrack />
      </div>
    </>
  )
}

