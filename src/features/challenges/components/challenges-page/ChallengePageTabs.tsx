'use client'

import { Flag, Zap } from 'lucide-react'
import { cn } from '@/shared/lib/utils'
import { AppTabs } from '@/shared/ui'
import type { ChallengesMainTab } from '../../types'
import ChallengeEventSummary from '../ChallengeEventSummary'

type ChallengePageTabsProps = {
  currentTab: ChallengesMainTab
  onTabChange: (tab: ChallengesMainTab) => void
  selectedEventName?: string
  eventStats?: { solvedCount: number; totalCount: number } | null
  compact?: boolean
  iconOnly?: boolean
  showSummary?: boolean
  className?: string
}

export default function ChallengePageTabs({
  currentTab,
  onTabChange,
  selectedEventName,
  eventStats,
  compact = false,
  iconOnly = false,
  showSummary = true,
  className,
}: ChallengePageTabsProps) {
  return (
    <div
      data-tour="challenge-page-tabs"
      className={cn(
        'flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center',
        iconOnly && 'inline-flex',
        compact ? 'gap-2' : 'gap-4',
        className
      )}
    >
      <AppTabs
        items={[
          {
            value: 'challenges',
            label: <span className={cn(iconOnly && 'text-[11px] font-semibold')}>Challenges</span>,
            icon: Flag
          },
          {
            value: 'events',
            label: <span className={cn(iconOnly && 'text-[11px] font-semibold')}>Events</span>,
            icon: Zap
          },
        ]}
        value={currentTab}
        onValueChange={onTabChange}
        className={cn(
          iconOnly ? 'w-full xl:w-[176px]' : 'w-full sm:w-auto xl:w-full',
          '[&>div]:border-[#d8a856]/25 [&>div]:bg-[#0f0b07]/85 [&>div]:shadow-[0_8px_32px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(216,168,86,0.12)]',
          '[&_button[data-state=active]]:bg-gradient-to-r [&_button[data-state=active]]:from-amber-600/40 [&_button[data-state=active]]:via-amber-700/35 [&_button[data-state=active]]:to-amber-800/30 [&_button[data-state=active]]:border-[#e7a83e]/70 [&_button[data-state=active]]:text-amber-100 [&_button[data-state=active]]:shadow-[0_0_12px_rgba(231,168,62,0.25)] [&_button[data-state=active]_svg]:text-amber-300',
          '[&_button:not([data-state=active])]:text-neutral-400 [&_button:not([data-state=active])]:hover:text-amber-200'
        )}
        size={compact ? 'sm' : 'md'}
        stretch={true}
        hideActiveLabel={iconOnly}
        collapseActive={iconOnly}
        ariaLabel="Challenge page tabs"
      />

      {showSummary && !compact && (
        <ChallengeEventSummary
          selectedEventName={selectedEventName}
          eventStats={eventStats}
        />
      )}
    </div>
  )
}
