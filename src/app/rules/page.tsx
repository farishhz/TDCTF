"use client"

import { RulesMarkdownRenderer } from '@/shared/markdown/MarkdownRenderer'
import Loader from '@/shared/components/Loader'
import PageBackground from '@/shared/components/PageBackground'
import Footer from "@/_layouts/Footer";
import { rulesConfig } from "@/_vars/rules";
import { useAuth } from '@/shared/contexts/AuthContext'
import {
  SURFACE_GLASS_CARD_COMPACT_CLASS,
  THEME_PRIMARY_SELECTION_CLASS,
  TYPO_PAGE_TITLE_CLASS,
  TYPO_CARD_TITLE_CLASS,
  TYPO_METADATA_CLASS,
  PAGE_MAIN_CONTAINER_5XL
} from '@/shared/styles'
import { cn } from '@/shared/lib/utils'
import BackButton from '@/shared/components/BackButton'

export default function RulesPage() {
  const { loading } = useAuth()

  if (loading) {
    return (
      <PageBackground
        className="flex justify-center items-center overflow-hidden"
        selectionClassName="selection:bg-[#ffd282]/30 text-white"
      >
        <Loader color="text-[#ffd282]" />
      </PageBackground>
    )
  }

  return (
    <PageBackground
      className="flex flex-col overflow-hidden"
      selectionClassName="selection:bg-[#ffd282]/30 text-white"
    >

      <main className={cn(PAGE_MAIN_CONTAINER_5XL, "flex-1 flex flex-col space-y-6 pt-4 pb-12")}>
        {/* TACTICAL HEADER */}
        <header className="relative overflow-hidden rounded-2xl border border-[#d8a856]/30 bg-gradient-to-b from-[#180e07]/90 via-[#0e0704]/95 to-[#080402]/98 p-6 md:p-8 shadow-[0_12px_40px_rgba(0,0,0,0.85)]">
          <div
            className="absolute -right-10 -bottom-10 w-64 h-64 pointer-events-none opacity-[0.06] bg-contain bg-no-repeat bg-center select-none"
            style={{ backgroundImage: `url('/assets/wheel-emblem-Ck8lZNVB.webp')` }}
          />
          <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#ffd282]/50 to-transparent pointer-events-none" />

          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-[#ffd282]/10 border border-[#d8a856]/30 text-[10px] font-cinzel font-bold text-[#ffd282] uppercase tracking-widest">
                <span>⚖</span> Dharma Sang Ksatria
              </div>
              <h1 className="text-2xl md:text-3xl font-cinzel font-bold tracking-wider text-[#ffd282] drop-shadow-[0_2px_12px_rgba(255,210,130,0.3)]">
                Kodrat & Aturan Medan Tempur
              </h1>
              <p className="text-xs md:text-sm text-[#cfc2ad] max-w-xl">
                Setiap penantang terikat oleh sumpah ksatria. Bertandinglah secara jujur, pantang berbuat curang, dan raih kemenangan dengan kehormatan.
              </p>
            </div>

            <BackButton
              href="/"
              label="Dashboard"
            />
          </div>
        </header>

        {/* RULES LIST - Pinaka Celestial Cards */}
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {rulesConfig.rules.map((rule, idx) => (
            <div
              key={idx}
              className="group relative flex flex-col gap-2 p-5 rounded-xl border border-[#d8a856]/20 bg-[#0c0704]/85 hover:border-[#ffd282]/50 hover:bg-[#150c06] shadow-[0_4px_16px_rgba(0,0,0,0.6)] transition-all duration-300"
            >
              <div className="flex items-start gap-3.5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#ffd282]/10 text-xs font-mono font-bold text-[#ffd282] border border-[#d8a856]/30 shadow-[0_0_10px_rgba(255,210,130,0.15)] group-hover:scale-105 transition-transform">
                  {String(idx + 1).padStart(2, '0')}
                </div>
                <div className="flex-1 space-y-1.5 min-w-0">
                  <h3 className="font-cinzel font-bold text-base text-white tracking-wide leading-tight group-hover:text-[#ffd282] transition-colors">
                    {rule.title}
                  </h3>
                  <div className="text-xs text-[#cfc2ad] leading-relaxed font-medium">
                    <RulesMarkdownRenderer content={rule.description} />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* STEALTH FLAG - Perfectly Invisible */}
        {rulesConfig.showHiddenFlag && (
          <div className="mt-8 flex justify-center">
            <p className="text-[15px] font-mono select-all cursor-help text-[#fafafa] dark:text-[#0b0f19] leading-none opacity-100 hover:opacity-100 transition-opacity">
              {rulesConfig.hiddenFlagBase64}
            </p>
          </div>
        )}
      </main>

      <Footer />
    </PageBackground>
  )
}
