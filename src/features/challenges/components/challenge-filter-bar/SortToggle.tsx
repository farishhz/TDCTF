'use client'

import { Clock3 } from 'lucide-react'
import { SURFACE_FILTER_ITEM_CLASS, SURFACE_FILTER_ITEM_ACTIVE_CLASS } from '@/shared/styles'
import type { ChallengeSortMode } from '../../types'

type SortToggleProps = {
  sortMode: ChallengeSortMode
  onToggle: () => void
}

export default function SortToggle({ sortMode, onToggle }: SortToggleProps) {
  const isDefaultSort = sortMode === 'default'

  return (
    <button
      type="button"
      data-tour="challenge-sort-toggle"
      onClick={onToggle}
      title={sortMode === 'default' ? 'Switch to newest first' : 'Switch to default sort'}
      aria-label="Toggle challenge sorting"
      className={`inline-flex h-8 w-8 sm:w-auto sm:px-2.5 items-center justify-center rounded-lg border transition ${isDefaultSort
        ? 'border-[#d8a856]/20 bg-[#17100a]/80 text-neutral-300 hover:border-[#e7a83e]/50 hover:text-amber-200 hover:bg-[#20150b]/90'
        : 'border-[#e7a83e]/70 bg-gradient-to-r from-amber-600/40 via-amber-700/35 to-amber-800/30 text-amber-100 shadow-[0_0_12px_rgba(231,168,62,0.25)] font-bold'
        }`}
    >
      <Clock3 size={16} className={isDefaultSort ? 'text-neutral-400' : 'text-amber-300'} />
      <span className="hidden sm:inline-block min-w-[48px] text-center ml-1.5 text-[11px] font-bold tracking-wide">
        {isDefaultSort ? 'Default' : 'Newest'}
      </span>
    </button>
  )
}
