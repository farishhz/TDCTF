'use client'

import React, { memo } from 'react'
import APP from '@/config'
import { useSystemSettings } from '@/shared/contexts/SystemSettingsContext'
import type { useChallengesPageData } from '../../hooks/useChallengesPageData'
import { useChallengeStats } from '../../hooks/useChallengeStats'
import ChallengeFilterBar from '../ChallengeFilterBar'
import DesktopChallengeFilterSidebar from '../challenge-filter-bar/DesktopChallengeFilterSidebar'
import ChallengeListContent from './ChallengeListContent'
import ChallengePageTabs from './ChallengePageTabs'
import WriteupSection from './WriteupSection'

type ChallengesPageData = ReturnType<typeof useChallengesPageData>

type ChallengesTabPanelProps = {
  data: ChallengesPageData
}

function ChallengesTabPanelComponent({
  data,
}: ChallengesTabPanelProps) {
  const { settings } = useSystemSettings()
  const myStats = useChallengeStats(data.user, data.challenges, data.eventId)

  return (
    <div className="flex flex-col gap-4 xl:grid xl:grid-cols-[176px_minmax(0,1fr)] xl:gap-8 2xl:gap-10 xl:items-start">
      <div className="relative z-30 flex flex-col gap-4 xl:sticky xl:top-[80px] xl:self-start 2xl:gap-5">
        <ChallengePageTabs
          currentTab={data.currentTab}
          onTabChange={data.setCurrentTab}
          showSummary={false}
          iconOnly
          compact
          className="xl:w-[176px]"
        />

        <DesktopChallengeFilterSidebar
          filters={data.filters}
          categories={data.categories}
          difficulties={data.difficulties}
          onFilterChange={data.setFilters}
          stats={myStats}
        />
      </div>

      <div className="min-w-0 space-y-4 2xl:space-y-5">
        <ChallengeFilterBar
          filters={data.filters}
          events={data.enrichedEvents}
          selectedEventId={data.eventId}
          onEventChange={data.attemptEventSelect}
          sortMode={data.sortMode}
          onSortModeChange={() => data.setSortMode((prev) => prev === 'default' ? 'newest' : 'default')}
          hideMainEventOption={settings.disable_default_challenges}
          showSearch={true}
          settings={data.filterSettings}
          categories={data.categories}
          difficulties={data.difficulties}
          onFilterChange={data.setFilters}
          onSettingsChange={data.setFilterSettings}
          onClear={() => data.setFilters({ status: 'all', category: 'all', difficulty: 'all', search: '', feature: 'N' })}
          hideSidebarFiltersOnDesktop
        />

        {data.eventId && (data.selectedEventObj as any)?.writeup_deadline && !data.eventJoinBlocked && (
          <div className="mb-4">
            <WriteupSection
              eventId={data.eventId}
              writeupDeadline={(data.selectedEventObj as any).writeup_deadline}
            />
          </div>
        )}

        <div data-tour="challenge-list" data-challenge-list-anchor className="min-w-0">
          <ChallengeListContent
            initialLoading={data.initialLoading}
            eventMembershipLoading={data.eventMembershipLoading}
            eventMembershipEventId={data.eventMembership?.event_id}
            eventId={data.eventId}
            eventJoinBlocked={data.eventJoinBlocked}
            filteredChallenges={data.filteredChallenges}
            challenges={data.challenges}
            sortedFilteredChallenges={data.sortedFilteredChallenges}
            grouped={data.grouped}
            orderedKeys={data.orderedKeys}
            layoutMode={data.layoutMode}
            filterSettings={data.filterSettings}
            selectedEventObj={data.selectedEventObj}
            selectedEventStart={data.selectedEventStart}
            selectedEventNotStarted={data.selectedEventNotStarted}
            selectedEventEnded={data.selectedEventEnded}
            nowDate={data.nowDate}
            formatRemaining={data.formatRemaining}
            workingByChallenge={data.workingByChallenge}
            onOpenChallenge={data.openChallenge}
          />
        </div>
      </div>
    </div>
  )
}

const ChallengesTabPanel = memo(ChallengesTabPanelComponent, (prevProps, nextProps) => {
  const p = prevProps.data
  const n = nextProps.data

  return (
    p.currentTab === n.currentTab &&
    p.eventId === n.eventId &&
    p.sortMode === n.sortMode &&
    p.layoutMode === n.layoutMode &&
    p.initialLoading === n.initialLoading &&
    p.eventMembershipLoading === n.eventMembershipLoading &&
    p.eventJoinBlocked === n.eventJoinBlocked &&
    p.challenges === n.challenges &&
    p.filteredChallenges === n.filteredChallenges &&
    p.filters === n.filters &&
    p.filterSettings === n.filterSettings &&
    p.user === n.user &&
    p.workingByChallenge === n.workingByChallenge &&
    p.openChallenge === n.openChallenge
  )
})

export default ChallengesTabPanel
