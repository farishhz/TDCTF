"use client"

// React Imports
import React from "react"
import dynamic from "next/dynamic"
import { LayoutGrid, Zap, TrendingUp, BarChart3, Target } from "lucide-react"

// Shared Imports
import { Skeleton } from "@/shared/ui"
import { useTheme } from "@/shared/contexts"
import { ChallengeWithSolve } from "@/shared/types"
import { UserEmptyState, UserSection } from "../ui"
import APP from "@/config"

const Plot = dynamic(() => import("react-plotly.js"), {
  ssr: false,
  loading: () => <Skeleton className="h-64 w-full" />,
})

type Props = {
  solvedChallenges: ChallengeWithSolve[]
  firstBloodIds: string[]
  isDark?: boolean
  flagStats?: { correct_submissions: number; incorrect_submissions: number } | null
  categoryTotals?: { category: string; total_challenges: number }[]
}

/* ===================== THEME ===================== */

const theme = (isDark: boolean) => ({
  bg: "rgba(12,7,4,0.6)",
  text: "#f3e7cb",
  grid: "rgba(216,168,86,0.15)",
})

const pieColors = [
  "#ffd282",
  "#e7a83e",
  "#d8a856",
  "#b87333",
  "#f59e0b",
]

/** Map difficulty color names from APP.difficultyStyles to actual hex values */
const DIFFICULTY_COLOR_HEX: Record<string, string> = {
  cyan:   "#06b6d4",
  green:  "#22c55e",
  yellow: "#eab308",
  red:    "#ef4444",
  purple: "#a855f7",
  gray:   "#6b7280",
}

function getDifficultyHex(difficulty: string): string {
  const rawDiff = difficulty.trim()
  const normalizedDiff = rawDiff === 'imposible' ? 'Impossible'
    : rawDiff.charAt(0).toUpperCase() + rawDiff.slice(1).toLowerCase()
  const colorName = (APP.difficultyStyles as Record<string, string>)[normalizedDiff] || 'gray'
  return DIFFICULTY_COLOR_HEX[colorName] || DIFFICULTY_COLOR_HEX.gray
}

/* ===================== HELPERS ===================== */

function groupSolvesOverTime(solved: ChallengeWithSolve[]) {
  const map: Record<string, number> = {}

  solved.forEach(s => {
    if (!s.solved_at) return
    const d = new Date(s.solved_at).toISOString().slice(0, 10)
    map[d] = (map[d] || 0) + 1
  })

  return Object.keys(map)
    .sort()
    .map(date => ({ date, count: map[date] }))
}

/* ===================== COMPONENT ===================== */

export default function UserStatsPlotly({
  solvedChallenges,
  firstBloodIds,
  isDark,
  flagStats,
  categoryTotals,
}: Props) {
  const { theme: currentTheme } = useTheme()
  const isDarkMode = typeof isDark === "boolean" ? isDark : currentTheme === "dark"

  const t = theme(isDarkMode)

  // If there are no solves, show a friendly empty state matching UserProfile
  if (!solvedChallenges || solvedChallenges.length === 0) {
    return (
      <UserEmptyState
        icon={BarChart3}
        title="No stat data available"
        description="Solve some challenges to see stats here."
      />
    )
  }

  /* ===== ACCURACY STATS ===== */
  const correct = flagStats?.correct_submissions ?? solvedChallenges.length
  const incorrect = flagStats?.incorrect_submissions ?? 0
  const total = correct + incorrect

  /* ===== CATEGORY ===== */
  const byCategory: Record<string, number> = {}
  solvedChallenges.forEach(s => {
    const rawCategory = s.category || "Uncategorized"
    const c = rawCategory.split('/')[0]
    byCategory[c] = (byCategory[c] || 0) + 1
  })

  // Build aggregated totals per parent category (for bar chart fallback)
  const categoryTotalMap: Record<string, number> = {}
  if (categoryTotals) {
    categoryTotals.forEach(({ category, total_challenges }) => {
      const parent = (category || '').split('/')[0]
      if (!parent) return
      categoryTotalMap[parent] = (categoryTotalMap[parent] || 0) + total_challenges
    })
  }

  /* ===== DIFFICULTY ===== */
  const byDifficulty: Record<string, number> = {}
  solvedChallenges.forEach(s => {
    const d = s.difficulty || "Unknown"
    byDifficulty[d] = (byDifficulty[d] || 0) + 1
  })

  const diffKeys = Object.keys(byDifficulty)
  const diffColors = diffKeys.map(key => getDifficultyHex(key))
  const firstBloodCount = firstBloodIds.length

  const categoriesCount = Object.keys(byCategory).length
  const difficultiesCount = Object.keys(byDifficulty).length

  const timeSeries = groupSolvesOverTime(solvedChallenges)

  // Radar chart data prep
  const catKeys = Object.keys(byCategory)
  const catValues = Object.values(byCategory)
  const radarTheta = catKeys.length > 0 ? [...catKeys, catKeys[0]] : []
  const radarR = catValues.length > 0 ? [...catValues, catValues[0]] : []

  const topCategoryEntry = Object.entries(byCategory).sort((a, b) => b[1] - a[1])[0]
  const topCategoryName = topCategoryEntry ? topCategoryEntry[0] : null
  const accuracyPct = total > 0 ? Math.round((correct / total) * 100) : 100

  const baseLayout = {
    dragmode: false as const,
    autosize: true,
    showlegend: false,
    paper_bgcolor: t.bg,
    plot_bgcolor: t.bg,
    font: { color: t.text, size: 11 },
    margin: { t: 40, b: 40, l: 60, r: 60 },
    hoverlabel: {
      bgcolor: "#0c0704",
      bordercolor: "#d8a856",
      font: { color: "#ffd282" },
    },
  }

  return (
    <div className="space-y-6">
      {/* Guardian Tactical Insight Banner with Rama Avatar & Celestial Assets */}
      <div className="relative overflow-hidden rounded-2xl border border-[#d8a856]/30 bg-gradient-to-r from-[#1b0f07] via-[#0f0804] to-[#080402] p-5 shadow-[0_8px_30px_rgba(0,0,0,0.85)]">
        <div
          className="absolute -right-8 -bottom-8 w-48 h-48 pointer-events-none opacity-[0.06] bg-contain bg-no-repeat bg-center select-none"
          style={{ backgroundImage: `url('/assets/wheel-emblem-Ck8lZNVB.webp')` }}
        />
        <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#ffd282]/50 to-transparent pointer-events-none" />

        <div className="relative z-10 flex flex-col sm:flex-row items-center gap-5">
          <div className="relative shrink-0 w-20 h-20 rounded-2xl overflow-hidden border-2 border-[#ffd282]/50 shadow-[0_0_20px_rgba(255,210,130,0.25)] bg-[#140b05] ring-2 ring-[#d8a856]/20">
            <img
              src="/assets/dialogchar/rama_impressed.webp"
              alt="Sri Rama Guardian"
              className="w-full h-full object-cover object-top"
            />
          </div>
          <div className="flex-1 text-center sm:text-left space-y-1.5">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#ffd282]/10 border border-[#d8a856]/30 text-[10px] font-cinzel font-bold text-[#ffd282] uppercase tracking-wider">
              <span>🏹</span> Analisis Taktis Busur Pinaka
            </div>
            <h3 className="text-base sm:text-lg font-cinzel font-bold text-white tracking-wide">
              {accuracyPct >= 80 ? 'Bidikan Presisi Ksatria Utama' : 'Keteguhan Hati Sang Penantang'}
            </h3>
            <p className="text-xs text-[#cfc2ad] italic leading-relaxed">
              &quot;{accuracyPct >= 80
                ? `Bidikan panahmu sangat tajam menembus sasaran. Penguasaan kategori ${topCategoryName || 'arena'} memperlihatkan ketangkasan ksatria yang disegani.`
                : 'Setiap anak panah yang meleset adalah tempaan bagi insting tempurmu. Bangkit dan taklukkan bendera berikutnya!'} &quot;
            </p>
          </div>
          <div className="flex sm:flex-col gap-4 sm:gap-2 shrink-0 text-center sm:text-right border-t sm:border-t-0 sm:border-l border-[#d8a856]/20 pt-3 sm:pt-0 sm:pl-5">
            <div>
              <div className="text-[10px] uppercase font-cinzel tracking-wider text-[#a9927d]">Akurasi Bidikan</div>
              <div className="text-xl sm:text-2xl font-bold font-mono text-[#ffd282] drop-shadow-[0_0_8px_rgba(255,210,130,0.3)]">{accuracyPct}%</div>
            </div>
            <div>
              <div className="text-[10px] uppercase font-cinzel tracking-wider text-[#a9927d]">Kategori Terkuat</div>
              <div className="text-xs sm:text-sm font-bold font-cinzel text-white truncate max-w-[120px]">{topCategoryName || '-'}</div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* CATEGORY (2/3 width) */}
        <div className="lg:col-span-2">
          <UserSection
            title="Distribusi Penaklukan per Kategori"
            description={`${categoriesCount} kategori tantangan telah kau taklukkan.`}
            icon={LayoutGrid}
          >
            {catKeys.length >= 3 ? (
              /* Radar chart with celestial gold colors */
              <Plot
                key={`cat-${isDarkMode}`}
                data={[
                  {
                    type: "scatterpolar",
                    r: radarR,
                    theta: radarTheta,
                    fill: "toself",
                    fillcolor: "rgba(216, 168, 86, 0.25)",
                    line: {
                      color: "#ffd282",
                      width: 2,
                    },
                    marker: {
                      color: "#ffd282",
                      size: 6,
                    },
                    hovertemplate: "%{theta}: %{r} penaklukan<extra></extra>",
                  },
                ]}
                layout={{
                  ...baseLayout,
                  height: 280,
                  polar: {
                    gridshape: "linear",
                    radialaxis: {
                      visible: true,
                      showticklabels: false,
                      ticks: "",
                      gridcolor: "rgba(216, 168, 86, 0.12)",
                      linecolor: "transparent",
                    },
                    angularaxis: {
                      color: t.text,
                      gridcolor: "rgba(216, 168, 86, 0.12)",
                      linecolor: "rgba(216, 168, 86, 0.25)",
                    },
                    bgcolor: "transparent",
                  },
                }}
                style={{ width: "100%" }}
                useResizeHandler
                config={{ displayModeBar: false }}
              />
            ) : (
              /* Horizontal stacked bar fallback */
              <Plot
                key={`cat-bar-${isDarkMode}`}
                data={[
                  {
                    name: "Selesai",
                    type: "bar",
                    y: catKeys,
                    x: catValues,
                    orientation: "h" as const,
                    marker: {
                      color: "#ffd282",
                    },
                    text: catKeys.map(k => {
                      const total = categoryTotalMap[k] || catValues[catKeys.indexOf(k)]
                      return `${byCategory[k]}/${total}`
                    }),
                    textposition: "inside" as const,
                    textfont: { color: "#000000", size: 12, family: "monospace" },
                    hovertemplate: "%{y}: %{x} ditaklukkan<extra></extra>",
                  },
                  {
                    name: "Tersisa",
                    type: "bar",
                    y: catKeys,
                    x: catKeys.map(k => {
                      const total = categoryTotalMap[k] || 0
                      const solved = byCategory[k] || 0
                      return Math.max(0, total - solved)
                    }),
                    orientation: "h" as const,
                    marker: {
                      color: "rgba(216, 168, 86, 0.15)",
                    },
                    hovertemplate: "%{y}: %{x} tersisa<extra></extra>",
                  },
                ]}
                layout={{
                  ...baseLayout,
                  height: 280,
                  barmode: "stack",
                  showlegend: false,
                  xaxis: {
                    title: { text: "Tantangan" },
                    gridcolor: t.grid,
                    dtick: 1,
                  },
                  yaxis: {
                    automargin: true,
                  },
                  margin: { t: 20, b: 40, l: 100, r: 20 },
                }}
                style={{ width: "100%" }}
                useResizeHandler
                config={{ displayModeBar: false }}
              />
            )}
          </UserSection>
        </div>

        {/* DIFFICULTY (1/3 width) */}
        <div className="lg:col-span-1">
          <UserSection
            title="Tingkat Kesulitan"
            description={`${difficultiesCount} tingkat tantangan telah dikuasai.`}
            icon={Zap}
          >
            <Plot
              key={`diff-${isDarkMode}`}
              data={[
                {
                  type: "pie",
                  labels: Object.keys(byDifficulty),
                  values: Object.values(byDifficulty),
                  hole: 0.5,
                  marker: {
                    colors: diffColors,
                    line: { color: t.bg, width: 1 },
                  },
                  textinfo: "label+percent",
                  hovertemplate:
                    "%{label}<br>%{value} penaklukan<extra></extra>",
                },
              ]}
              layout={{ ...baseLayout, height: 260, showlegend: false }}
              style={{ width: "100%" }}
              useResizeHandler
              config={{ displayModeBar: false }}
            />
          </UserSection>
        </div>

        {/* SOLVES OVER TIME (2/3 width) */}
        <div className="lg:col-span-2">
          <UserSection
            title="Aktivitas Penaklukan dari Waktu ke Waktu"
            description={`${firstBloodCount} First Blood tercatat dalam lingkup ini.`}
            icon={TrendingUp}
          >
            <Plot
              key={`line-${isDarkMode}`}
              data={[
                {
                  type: "scatter",
                  mode: "lines+markers",
                  x: timeSeries.map(d => d.date),
                  y: timeSeries.map(d => d.count),
                  line: { width: 3, color: "#ffd282" },
                  marker: {
                    size: 7,
                    color: "#e7a83e",
                    line: { color: "#ffffff", width: 1.5 },
                  },
                  hovertemplate:
                    "%{x}<br>%{y} penaklukan<extra></extra>",
                },
              ]}
              layout={{
                ...baseLayout,
                height: 260,
                xaxis: { gridcolor: t.grid },
                yaxis: {
                  title: { text: "Penaklukan" },
                  gridcolor: t.grid,
                },
                showlegend: false,
              }}
              style={{ width: "100%" }}
              useResizeHandler
              config={{ scrollZoom: false, displayModeBar: false }}
            />
          </UserSection>
        </div>

        {/* SUBMISSION ACCURACY (1/3 width) */}
        <div className="lg:col-span-1">
          <UserSection
            title="Akurasi Pengiriman Bendera"
            description={`${total} percobaan bendera tercatat.`}
            icon={Target}
          >
            <Plot
              key={`accuracy-${isDarkMode}`}
              data={[
                {
                  type: "pie",
                  labels: ["Tepat", "Meleset"],
                  values: [correct, incorrect],
                  hole: 0.5,
                  marker: {
                    colors: ["#22c55e", "#ef4444"],
                    line: { color: t.bg, width: 1 },
                  },
                  textinfo: "label+percent",
                  hovertemplate:
                    "%{label}<br>%{value} percobaan<extra></extra>",
                },
              ]}
              layout={{ ...baseLayout, height: 260, showlegend: false }}
              style={{ width: "100%" }}
              useResizeHandler
              config={{ displayModeBar: false }}
            />
          </UserSection>
        </div>

      </div>
    </div>
  )
}
