"use client";

// React Imports
import { useEffect, useState } from 'react'
import { motion } from "framer-motion";
import { Star, GitBranch, Users, Github, BookOpen, Code, ScrollText, Info, ListOrdered, MessageSquare, Clock, Globe } from 'lucide-react'
import Image from "next/image";

// Shared Imports
import APP from "@/config";
import { TDCTF } from "@/_vars/const";
import { VERSION, BUILD_TIME } from "@/_vars/version";
import Loader from '@/shared/components/Loader'
import ImageWithFallback from '@/shared/components/ImageWithFallback'
import BrandLogo from '@/shared/components/BrandLogo'
import PageBackground from '@/shared/components/PageBackground'
import CommunityShowcase from '@/shared/components/CommunityShowcase'
import Footer from "@/_layouts/Footer";

import { useAuth } from '@/shared/contexts/AuthContext'
import {
  SURFACE_GLASS_CARD_COMPACT_CLASS,
  SURFACE_GLASS_CARD_INTERACTIVE_BLUE_CLASS,
  THEME_PRIMARY_PILL_CLASS,
  THEME_PRIMARY_SELECTION_CLASS,
} from '@/shared/styles'

const CONTRIBUTORS = [
  "@farishhz",
  // "@GZTimeWalker",
  // "@hez2010",
  // "@GrakePch",
  //   "@Hanmur",
  //   "@KPwnZ",
  //   "@kengwang",
  //   "@idawnlight",
  //   "@Konano",
  //   "@YanWQ-monad",
  //   "@Ad-Bean",
  //   "@Reverier-Xu",
  //   "@TonyCrane",
  //   "@mcyydscc",
  //   "@cyc4188",
  //   "@Zeroc0077",
  //   "@weyung",
  //   "@happybear1234",
  //   "@xfoxfu",
];

function fillContributors(list: string[], minLength = 14) {
  if (list.length === 0) return [];

  const result: string[] = [];
  let i = 0;

  while (result.length < minLength) {
    result.push(list[i % list.length]);
    i++;
  }

  return result;
}
const filledContributors = fillContributors(CONTRIBUTORS, 14);

const LINKS = [
  { name: "Website", href: TDCTF.tdctf_url || "#", icon: Globe, description: "Official site" },
  { name: "GitHub", href: TDCTF.tdctf_github || "#", icon: Github, description: "Creator" },
  { name: "Developer", href: TDCTF.tdctf_docs || "#", icon: Code, description: "Developer portfolio" },
  { name: "Discord", href: TDCTF?.tdctf_discord || "#", icon: MessageSquare, description: "Community chat" },
];

export default function InfoPage() {
  const [repoStats, setRepoStats] = useState<{ stars: number; forks: number } | null>(null)
  const { loading } = useAuth()

  useEffect(() => {
    const repoUrl = TDCTF.tdctf_github
    if (!repoUrl) return
    try {
      const m = repoUrl.match(/github\.com\/(.+?)\/(.+?)(?:\.git|\/|$)/i)
      if (!m) return
      const owner = m[1]
      const repo = m[2]
      const api = `https://api.github.com/repos/${owner}/${repo}`
      fetch(api)
        .then(r => r.ok ? r.json() : null)
        .then((data) => {
          if (!data) return
          setRepoStats({ stars: data.stargazers_count || 0, forks: data.forks_count || 0 })
        })
        .catch(() => { })
    } catch (e) {
      // ignore
    }
  }, [])

  if (loading) return <Loader fullscreen color="text-[#ffd282]" />;

  return (
    <PageBackground
      className="flex flex-col overflow-hidden"
      selectionClassName="selection:bg-[#ffd282]/30 text-white"
    >
      <main className="flex-1 flex flex-col items-center relative z-10 w-full px-4 py-6 sm:px-6 lg:py-8">
        {/* HERO SECTION */}
        <section className="w-full max-w-3xl mx-auto flex flex-col items-center text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mb-2 flex flex-row items-center justify-center gap-3 text-3xl font-black tracking-tight sm:text-5xl"
          >
            <ImageWithFallback
              src={TDCTF.tdctf_logo}
              alt={`${TDCTF.tdctf_title} logo`}
              size={80}
              rounded={false}
            />
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-3xl sm:text-5xl"
            >
              <BrandLogo name={TDCTF.tdctf_title} />
            </motion.span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="max-w-5xl text-sm leading-6 text-[#cfc2ad] sm:text-base pb-3"
          >
            Platform Capture The Flag (CTF) tematik ksatria nusantara yang dirancang untuk kompetisi keamanan siber, lokakarya, dan pelatihan taktis.
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mb-4 font-mono text-[11px] text-[#ffd282]/80 sm:text-xs"
          >
            &gt; {APP.description || "Ngehack untuk senang-senang, bukan buat nyari profit"}
          </motion.p>
        </section>

        {/* COMBINED STATS & PROJECT INFO STRIP */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mb-6 flex w-full max-w-3xl flex-col p-4 sm:p-5 rounded-2xl border border-[#d8a856]/30 bg-gradient-to-b from-[#140b05]/95 via-[#0e0704]/98 to-[#080402]/98 shadow-[0_12px_40px_rgba(0,0,0,0.85)] relative overflow-hidden"
        >
          <div
            className="absolute -right-10 -bottom-10 w-48 h-48 pointer-events-none opacity-[0.05] bg-contain bg-no-repeat bg-center select-none"
            style={{ backgroundImage: `url('/assets/wheel-emblem-Ck8lZNVB.webp')` }}
          />

          {/* Top: GitHub Stats */}
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-8 pb-4 relative z-10">
            {repoStats && (
              <>
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-[#ffd282]/10 border border-[#d8a856]/30 text-[#ffd282] shadow-[0_0_10px_rgba(255,210,130,0.15)]">
                    <Star className="w-4 h-4" />
                  </div>
                  <div className="text-left">
                    <div className="text-lg font-bold font-mono text-[#ffd282] leading-tight">{repoStats.stars}</div>
                    <div className="text-[10px] text-[#a9927d] uppercase tracking-wider font-cinzel font-semibold">Stars</div>
                  </div>
                </div>
                <div className="h-8 w-px bg-[#d8a856]/20 hidden sm:block"></div>
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-[#ffd282]/10 border border-[#d8a856]/30 text-[#ffd282] shadow-[0_0_10px_rgba(255,210,130,0.15)]">
                    <GitBranch className="w-4 h-4" />
                  </div>
                  <div className="text-left">
                    <div className="text-lg font-bold font-mono text-[#ffd282] leading-tight">{repoStats.forks}</div>
                    <div className="text-[10px] text-[#a9927d] uppercase tracking-wider font-cinzel font-semibold">Forks</div>
                  </div>
                </div>
                <div className="h-8 w-px bg-[#d8a856]/20 hidden sm:block"></div>
              </>
            )}
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-[#ffd282]/10 border border-[#d8a856]/30 text-[#ffd282] shadow-[0_0_10px_rgba(255,210,130,0.15)]">
                <Users className="w-4 h-4" />
              </div>
              <div className="text-left">
                <div className="text-lg font-bold font-mono text-[#ffd282] leading-tight">{CONTRIBUTORS.length}</div>
                <div className="text-[10px] text-[#a9927d] uppercase tracking-wider font-cinzel font-semibold">Kontributor</div>
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="w-full h-px bg-[#d8a856]/20"></div>

          {/* Bottom: Technical Details */}
          <div className="flex flex-wrap items-center justify-center gap-y-2 gap-x-4 sm:gap-x-6 pt-3 text-[11px] font-mono text-[#a9927d] relative z-10">
            <div className="flex items-center gap-1.5">
              <Info size={14} className="text-[#ffd282]" />
              <span className="font-medium text-[#f3e7cb]">v{VERSION}</span>
            </div>

            <div className="flex items-center gap-1.5">
              <Clock size={14} className="text-[#ffd282]" />
              <span>{BUILD_TIME}</span>
            </div>

            <a href={`${TDCTF.tdctf_github}/blob/main/LICENSE` || "https://www.apache.org/licenses/LICENSE-2.0"} target="_blank" rel="noopener" className="flex items-center gap-1 hover:text-[#ffd282] transition-colors group">
              <ScrollText size={14} className="group-hover:text-[#ffd282] transition-colors" /> Apache 2.0
            </a>

            <a href={`${TDCTF.tdctf_github}/blob/main/CHANGELOG.md` || '#'} target="_blank" rel="noopener" className="flex items-center gap-1 hover:text-[#ffd282] transition-colors group">
              <ListOrdered size={14} className="group-hover:text-[#ffd282] transition-colors" /> Changelog
            </a>
          </div>
        </motion.div>

        {/* QUICK LINKS */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mb-8 grid w-full max-w-3xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {LINKS.map((link, i) => {
            const Icon = link.icon;
            if (link.href === "#") return null;
            return (
              <a
                key={i}
                href={link.href}
                target="_blank"
                rel="noopener"
                className="group flex flex-row items-center gap-3.5 p-3.5 rounded-xl border border-[#d8a856]/20 bg-[#0c0704]/85 hover:border-[#ffd282]/50 hover:bg-[#150c06] shadow-[0_4px_16px_rgba(0,0,0,0.6)] transition-all duration-300"
              >
                <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#ffd282]/10 border border-[#d8a856]/25 text-[#ffd282] group-hover:bg-[#ffd282]/20 group-hover:scale-110 transition-all duration-300">
                  <Icon className="w-5 h-5" />
                </div>
                <div className="flex flex-col">
                  <span className="text-sm font-bold font-cinzel text-white group-hover:text-[#ffd282] transition-colors">
                    {link.name}
                  </span>
                  <span className="text-[10px] text-[#a9927d] font-medium">{link.description}</span>
                </div>
              </a>
            );
          })}
        </motion.div>

        {/* CONTRIBUTORS MARQUEE & COMMUNITY SHOWCASE */}
        <CommunityShowcase />

      </main>

      <Footer />
    </PageBackground>
  );
}

