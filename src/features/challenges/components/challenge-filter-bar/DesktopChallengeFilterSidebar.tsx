'use client'

import { useEffect, useState } from 'react'
import { CheckCircle2, EyeOff, Flag, Gauge, Layers, LayoutGrid, ListChecks, ListFilter, MapPin, Search, ServerCog, X, Shield } from 'lucide-react'
import * as LucideIcons from 'lucide-react'
import { createPortal } from 'react-dom'
import type { ElementType } from 'react'
import APP from '@/config'
import { useCategories } from '@/shared/contexts/CategoriesContext'
import { cn } from '@/shared/lib/utils'
import { FilterSelect } from '@/shared/ui'
import {
  SURFACE_FILTER_ITEM_ACTIVE_CLASS,
  SURFACE_FILTER_ITEM_CLASS,
} from '@/shared/styles'
import {
  getCategoryDetails,
  getCategoryIcon,
  getSortedFilterValues,
} from '../../lib'
import type { ChallengeFilterState } from '../../types'
import type { ChallengeStats } from '../../hooks/useChallengeStats'
type DesktopChallengeFilterSidebarProps = {
  filters: ChallengeFilterState
  categories: string[]
  difficulties: string[]
  onFilterChange: (filters: any) => void
  stats?: ChallengeStats | null
}

export default function DesktopChallengeFilterSidebar({
  filters,
  categories,
  difficulties,
  onFilterChange,
  stats,
}: DesktopChallengeFilterSidebarProps) {
  const [searchOpen, setSearchOpen] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])
  const { categories: dbCategories } = useCategories()
  const categoryOrder = dbCategories.map((c) => c.name)
  const difficultyOrder = Object.keys(APP.difficultyStyles)
  const selectedCategory = filters.category || 'all'
  const selectedDifficulty = filters.difficulty || 'all'
  const difficultyActive = selectedDifficulty !== 'all'
  const searchQuery = String(filters.search || '').trim()
  const searchTitle = searchQuery
    ? `Search: ${searchQuery}. Click to edit search.`
    : 'Search challenges'

  const selectedStatus = filters.status || 'all'
  const statusActive = selectedStatus !== 'all'
  const StatusIcon = selectedStatus === 'solved' ? CheckCircle2 : selectedStatus === 'unsolved' ? EyeOff : ListFilter

  const selectedFeature = filters.feature || 'N'
  const featureActive = selectedFeature !== 'N'
  const FeatureIcon = selectedFeature === 'T' ? ListChecks : selectedFeature === 'S' ? ServerCog : selectedFeature === 'F' ? Flag : selectedFeature === 'G' ? MapPin : Layers

  const { sortedCategories, sortedDifficulties } = getSortedFilterValues({
    categories,
    difficulties,
    categoryOrder,
    difficultyOrder,
  })

  useEffect(() => {
    const handleSearchOpen = () => setSearchOpen(true)

    document.addEventListener('challenge-search-open', handleSearchOpen)
    return () => document.removeEventListener('challenge-search-open', handleSearchOpen)
  }, [])

  const scrollToChallengeFilter = () => {
    const anchor = document.querySelector<HTMLElement>('[data-tour="challenge-filter-bar"]')
    if (!anchor) return

    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        const top = anchor.getBoundingClientRect().top + window.scrollY - 80
        window.scrollTo({ top: Math.max(top, 0), behavior: 'smooth' })
      })
    })
  }

  const handleCategoryChange = (category: string) => {
    onFilterChange({ ...filters, category })
    scrollToChallengeFilter()
  }

  const handleStatusChange = (status: string) => {
    onFilterChange({ ...filters, status })
    scrollToChallengeFilter()
  }

  const handleDifficultyChange = (difficulty: string) => {
    onFilterChange({ ...filters, difficulty })
    scrollToChallengeFilter()
  }

  const handleFeatureChange = (feature: string) => {
    onFilterChange({ ...filters, feature })
    scrollToChallengeFilter()
  }

  return (
    <>
      <aside
        data-tour="challenge-sidebar-filters"
        className="relative z-20 hidden max-h-[calc(100vh-12rem)] overflow-y-auto overflow-x-hidden xl:block scroll-hidden pr-1 rounded-2xl"
      >
        <div className="flex w-[176px] flex-col gap-1.5 rounded-2xl border border-[#d8a856]/25 bg-[#0f0b07]/85 p-2 shadow-[0_8px_32px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(216,168,86,0.12)] backdrop-blur-xl">
          <div className="flex h-9 w-full items-center justify-between rounded-xl border border-[#d8a856]/20 bg-[#17100a]/80 px-3 text-xs font-semibold shadow-inner backdrop-blur-md transition-all text-neutral-300">
            {stats == null || stats.total === 0 ? (
              <span className="w-full text-center tabular-nums text-neutral-500">N/A</span>
            ) : (
              <>
                {stats.solved > 0 && stats.rank ? (
                  <span className="tabular-nums text-amber-200 font-bold">#{stats.rank}</span>
                ) : (
                  <span className="tabular-nums text-neutral-500">N/A</span>
                )}
                <div className="flex items-center gap-1.5">
                  <span className="tabular-nums text-emerald-400 font-bold">
                    {stats.solved}/{stats.total}
                  </span>
                  <Flag size={13} strokeWidth={2.5} className="shrink-0 text-emerald-400" />
                </div>
              </>
            )}
          </div>

          <button
            type="button"
            data-tour="challenge-sidebar-search-filter"
            onClick={() => setSearchOpen(true)}
            title={searchTitle}
            aria-label={searchTitle}
            className={iconButtonClass(Boolean(searchQuery))}
          >
            <Search size={19} className={searchQuery ? 'text-amber-300' : 'text-neutral-400'} />
            <span className={searchQuery ? 'truncate normal-case' : 'truncate'}>
              {searchQuery || 'Search'}
            </span>
          </button>

          <div data-tour="challenge-sidebar-status-filter" className="w-full">
            <FilterSelect
              value={selectedStatus}
              onChange={handleStatusChange}
              placeholder="Status"
              active={statusActive}
              clearable={false}
              className="w-full sm:w-full"
              triggerClassName={cn(
                "px-3 text-xs font-semibold h-9 rounded-xl border transition focus:ring-2 focus:ring-amber-500/30",
                statusActive ? SIDEBAR_ITEM_ACTIVE_CLASS : SIDEBAR_ITEM_IDLE_CLASS
              )}
              icon={
                <StatusIcon
                  size={14}
                  className={statusActive ? 'text-amber-200' : 'text-neutral-400'}
                />
              }
              options={[
                { value: 'all', label: 'All Status' },
                { value: 'unsolved', label: 'Unsolved' },
                { value: 'solved', label: 'Solved' },
              ]}
            />
          </div>

          <div data-tour="challenge-sidebar-feature-filter" className="w-full">
            <FilterSelect
              value={selectedFeature}
              onChange={handleFeatureChange}
              placeholder="Feature"
              active={featureActive}
              clearable={false}
              className="w-full sm:w-full"
              triggerClassName={cn(
                "px-3 text-xs font-semibold h-9 rounded-xl border transition focus:ring-2 focus:ring-amber-500/30",
                featureActive ? SIDEBAR_ITEM_ACTIVE_CLASS : SIDEBAR_ITEM_IDLE_CLASS
              )}
              icon={
                <FeatureIcon
                  size={14}
                  className={featureActive ? 'text-amber-200' : 'text-neutral-400'}
                />
              }
              options={[
                { value: 'N', label: 'All Features' },
                { value: 'T', label: 'Tasks' },
                { value: 'S', label: 'Services' },
                { value: 'F', label: 'Placeholder' },
                { value: 'G', label: 'Location' },
              ]}
            />
          </div>

          <div data-tour="challenge-sidebar-difficulty-filter" className="w-full">
            <FilterSelect
              value={selectedDifficulty}
              onChange={handleDifficultyChange}
              placeholder="Difficulty"
              active={difficultyActive}
              clearable={false}
              className="w-full sm:w-full"
              triggerClassName={cn(
                "px-3 text-xs font-semibold h-9 rounded-xl border transition focus:ring-2 focus:ring-amber-500/30",
                difficultyActive ? SIDEBAR_ITEM_ACTIVE_CLASS : SIDEBAR_ITEM_IDLE_CLASS
              )}
              icon={
                <Gauge
                  size={14}
                  className={difficultyActive ? 'text-amber-200' : 'text-neutral-400'}
                />
              }
              options={[
                { value: 'all', label: 'All Difficulties' },
                ...sortedDifficulties.map((difficulty) => ({
                  value: difficulty,
                  label: difficulty,
                })),
              ]}
            />
          </div>

          <div className="h-px w-full bg-gradient-to-r from-transparent via-[#d8a856]/30 to-transparent my-1" />

          <div className="px-2 pt-1 text-[10px] font-bold uppercase tracking-wider text-[#d8a856]/80">
            Categories
          </div>

          <div className="flex flex-col gap-2">
            <CategoryButton
              label="All Categories"
              active={selectedCategory === 'all'}
              icon={LayoutGrid}
              iconClassName="text-current"
              onClick={() => handleCategoryChange('all')}
            />

            {sortedCategories.map((category) => {
              const dbCat = dbCategories.find((c) => c.name === category)
              const CategoryIcon = dbCat ? ((LucideIcons as any)[dbCat.icon] || Shield) : getCategoryIcon(category)
              const color = dbCat ? `text-${dbCat.color}-500` : getCategoryDetails(category).color

              return (
                <CategoryButton
                  key={category}
                  label={category}
                  active={selectedCategory === category}
                  icon={CategoryIcon}
                  iconClassName={color}
                  onClick={() => handleCategoryChange(category)}
                />
              )
            })}
          </div>

          {/* Tactical Guardian Mini-Banner (Sri Rama's Tactical Tip) */}
          <div className="mt-5 pt-4 border-t border-[#d8a856]/20">
            <div className="relative overflow-hidden rounded-xl border border-[#d8a856]/25 bg-gradient-to-b from-[#18110b]/90 via-[#100b07]/95 to-[#080503]/98 p-3 shadow-md group transition-all duration-300 hover:border-[#e7a83e]/50">
              <div className="absolute -top-10 -right-10 w-24 h-24 bg-amber-500/10 rounded-full blur-xl pointer-events-none" />
              <div className="flex items-center gap-2.5">
                <div
                  className="relative shrink-0 w-11 h-11 rounded-lg overflow-hidden border border-[#e7a83e]/60 shadow-[0_0_10px_rgba(231,168,62,0.25)] bg-[#0d0905]"
                  style={{ clipPath: 'polygon(0 0, 100% 0, 90% 100%, 0 100%)' }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/assets/dialogchar/rama_focused.webp"
                    alt="Sri Rama"
                    className="w-full h-full object-cover object-top filter contrast-[1.05]"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-[10px] font-black uppercase tracking-wider text-amber-300 flex items-center gap-1">
                    <span>Pinaka Compass</span>
                  </div>
                  <p className="text-[11px] text-neutral-400 font-medium leading-tight mt-0.5">
                    Tekan <kbd className="px-1 py-0.5 rounded bg-black/60 border border-amber-500/40 text-[9px] font-mono text-amber-200">/</kbd> untuk cari cepat!
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </aside>

      {searchOpen && mounted && createPortal(
        <div
          className="fixed inset-0 z-[999] hidden items-start justify-center bg-black/60 px-4 pt-28 backdrop-blur-md xl:flex"
          onClick={() => setSearchOpen(false)}
        >
          <form
            className="relative w-full max-w-xl rounded-2xl border border-[#d8a856]/30 bg-[#0d0905]/95 p-3 shadow-[0_20px_50px_rgba(0,0,0,0.8),0_0_30px_rgba(231,168,62,0.15)] backdrop-blur-xl"
            onSubmit={(event) => {
              event.preventDefault()
              setSearchOpen(false)
              scrollToChallengeFilter()
            }}
            onClick={(event) => event.stopPropagation()}
          >
            <Search
              size={18}
              className="pointer-events-none absolute left-6 top-1/2 -translate-y-1/2 text-amber-400/60"
            />
            <label htmlFor="desktop-sidebar-search" className="sr-only">
              Search challenges
            </label>
            <input
              id="desktop-sidebar-search"
              type="text"
              value={filters.search}
              onChange={(event) => onFilterChange({ ...filters, search: event.target.value })}
              onKeyDown={(event) => {
                if (event.key === 'Escape') setSearchOpen(false)
              }}
              placeholder="Search challenge..."
              autoFocus
              className="h-12 w-full rounded-xl border border-[#d8a856]/20 bg-[#17100a]/90 pl-11 pr-12 text-base font-semibold text-amber-100 outline-none transition placeholder:text-neutral-500 focus:border-[#e7a83e]/60 focus:ring-2 focus:ring-amber-500/30"
            />
            <button
              type="button"
              onClick={() => setSearchOpen(false)}
              title="Close search"
              aria-label="Close search"
              className="absolute right-5 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-neutral-400 transition hover:bg-neutral-800 hover:text-amber-200"
            >
              <X size={17} />
            </button>
          </form>
        </div>,
        document.body
      )}
    </>
  )
}

const SIDEBAR_ITEM_IDLE_CLASS =
  "border-[#d8a856]/20 bg-[#17100a]/80 text-neutral-300 hover:border-[#e7a83e]/50 hover:bg-[#22170e]/95 hover:text-amber-200 transition-all duration-200 shadow-sm"

const SIDEBAR_ITEM_ACTIVE_CLASS =
  "border-[#e7a83e]/70 bg-gradient-to-r from-amber-600/40 via-amber-700/35 to-amber-800/30 text-amber-100 shadow-[0_0_14px_rgba(231,168,62,0.2),inset_0_1px_1px_rgba(255,255,255,0.2)] font-bold transition-all duration-200"

function iconButtonClass(active: boolean) {
  return `relative inline-flex h-9 w-full items-center gap-2 rounded-xl border px-3 text-left text-xs font-semibold transition focus:outline-none focus:ring-2 focus:ring-amber-500/30 ${active
    ? SIDEBAR_ITEM_ACTIVE_CLASS
    : SIDEBAR_ITEM_IDLE_CLASS
    }`
}

type CategoryButtonProps = {
  label: string
  active: boolean
  icon: ElementType
  iconClassName: string
  onClick: () => void
}

function CategoryButton({
  label,
  active,
  icon: Icon,
  iconClassName,
  onClick,
}: CategoryButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={iconButtonClass(active)}
      title={`Filter by ${label}`}
      aria-label={`Filter by ${label}`}
    >
      <Icon size={19} className={`shrink-0 ${active ? 'text-amber-200' : iconClassName}`} />
      <span className="truncate">{label}</span>
    </button>
  )
}
