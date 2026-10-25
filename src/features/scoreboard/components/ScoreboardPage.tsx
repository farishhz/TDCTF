'use client'

import { useMemo, useState, useEffect } from 'react'
import Link from 'next/link'
import { Coins, Droplet, Trophy, Rocket, Lock } from 'lucide-react'
import Loader from '@/shared/components/Loader'
import EmptyState from '@/shared/components/EmptyState'
import PageLoader from '@/shared/components/PageLoader'
import PageBackground from '@/shared/components/PageBackground'
import { AppTabs, FilterSelect } from '@/shared/ui'
import { CardContent } from '@/shared/ui/card'
import { SurfaceCard } from '@/shared/ui'
import {
  PAGE_MAIN_CONTAINER_6XL,
  THEME_PRIMARY_BG_CLASS,
  THEME_PRIMARY_BG_HOVER_CLASS,
  THEME_PRIMARY_SELECTION_CLASS,
  TYPO_SECTION_TITLE_CLASS,
  TYPO_PAGE_TITLE_CLASS,
  TYPO_METADATA_CLASS
} from '@/shared/styles'
import EventSelect from '@/features/events/components/EventSelect'
import { useScoreboardPageData } from '../hooks'
import ScoreboardChart from './ScoreboardChart'
import ScoreboardTable from './ScoreboardTable'
import ScoreboardScopeTabs from './ScoreboardScopeTabs'
import ScoreboardExportActions from './ScoreboardExportActions'
import ScoreboardPodium from './ScoreboardPodium'
import { cn } from '@/shared/lib/utils'

export default function ScoreboardPage() {
  const {
    user,
    authLoading,
    leaderboard,
    loading,
    firstBloodMode,
    setFirstBloodMode,
    view,
    setView,
    startedEvents,
    selectedEvent,
    setSelectedEvent,
    hasMounted,
    stableLeaderboard,
    isEmpty,
    isDark,
    eventParam,
    recentSolvesMap,
    selectedTag,
    setSelectedTag,
    activeTags,
  } = useScoreboardPageData()

  const categoryOptions = useMemo(() => [
    { value: 'all', label: 'All Categories' },
    ...activeTags.map((tag) => ({
      value: tag,
      label: tag,
      className: 'font-mono font-semibold'
    }))
  ], [activeTags])

  const [dynamicallyFrozenEventId, setDynamicallyFrozenEventId] = useState<string | null>(null)

  useEffect(() => {
    const handleEventFrozen = (e: any) => {
      if (e.detail?.eventId) {
        setDynamicallyFrozenEventId(String(e.detail.eventId))
      }
    }
    window.addEventListener('tdctf:event-frozen', handleEventFrozen)
    return () => window.removeEventListener('tdctf:event-frozen', handleEventFrozen)
  }, [])

  if (authLoading) return <Loader fullscreen />
  if (!user) return null

  const isAllView = view === 'all'
  const selectedScoreboardEvent = selectedEvent === 'all' || selectedEvent === 'main'
    ? undefined
    : startedEvents.find((event) => String(event.id) === String(selectedEvent))
  const isEventFrozen = Boolean(
    selectedScoreboardEvent &&
    selectedScoreboardEvent.event_mode !== 'practice' &&
    ((selectedScoreboardEvent.end_time &&
      new Date(selectedScoreboardEvent.end_time).getTime() <= Date.now()) ||
      dynamicallyFrozenEventId === String(selectedScoreboardEvent.id))
  )
  const chartStartDate = selectedScoreboardEvent?.start_time
  const exportEventLabel = selectedEvent === 'all'
    ? 'All Events'
    : selectedEvent === 'main'
      ? 'Main Scoreboard'
      : String(selectedScoreboardEvent?.name ?? 'Selected Event')

  return (
    <PageBackground
      selectionClassName={THEME_PRIMARY_SELECTION_CLASS}
      contentClassName={cn(PAGE_MAIN_CONTAINER_6XL, "space-y-6 py-4 sm:py-6")}
      backgroundUrl="/assets/baclgroundchen.png"
      backgroundOpacity={35}
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-3">
          <ScoreboardScopeTabs
            view={view}
            onViewChange={setView}
          />

          <div className="w-full sm:w-[130px]">
            <EventSelect
              value={selectedEvent}
              onChange={setSelectedEvent}
              events={startedEvents}
              className="w-full"
              defaultValue="all"
              clearable
              getEventLabel={(event: any) => String(event?.name ?? event?.title ?? 'Untitled')}
            />
          </div>

          {activeTags.length > 0 && (
            <FilterSelect
              options={categoryOptions}
              value={selectedTag || 'all'}
              defaultValue="all"
              onChange={(val) => setSelectedTag(val === 'all' ? '' : val)}
              placeholder="All Categories"
              className="w-full sm:w-[160px]"
            />
          )}
        </div>

        <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row sm:items-center">
          {!isEmpty && (
            <ScoreboardExportActions
              selectedEvent={selectedEvent}
              eventLabel={exportEventLabel}
              mode={firstBloodMode ? 'first-blood' : 'points'}
            />
          )}
          <AppTabs
            items={[
              { value: 'points', label: 'Points', icon: Coins },
              { value: 'first-blood', label: 'First Blood', icon: Droplet },
            ]}
            value={firstBloodMode ? 'first-blood' : 'points'}
            onValueChange={(tab) => setFirstBloodMode(tab === 'first-blood')}
            variant="panel"
            size="sm"
            className="w-full sm:w-fit"
            stretch
            ariaLabel="Scoreboard mode"
          />
        </div>
      </div>

      {isEventFrozen && (
        <div className="flex items-center gap-3.5 p-4 rounded-2xl bg-gradient-to-r from-cyan-950/40 via-blue-950/30 to-purple-950/20 border border-cyan-500/30 text-cyan-200 backdrop-blur-md shadow-lg shadow-cyan-950/20">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-500/20 border border-cyan-500/40 text-cyan-300 shadow-inner">
            <Lock className="w-5 h-5" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-bold text-sm tracking-wide text-white">Scoreboard Frozen (Competition Ended)</h3>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-cyan-500/20 text-cyan-300 border border-cyan-400/30">
                Locked
              </span>
            </div>
            <p className="text-xs text-cyan-200/80 mt-0.5 leading-relaxed">
              Peringkat dan perolehan skor resmi telah dikunci permanen sejak batas waktu kompetisi berakhir. Setiap pengiriman flag selanjutnya beralih ke Mode Latihan (Practice) dan tidak mengubah leaderboard.
            </p>
          </div>
        </div>
      )}

      {loading && leaderboard.length === 0 ? (
        <PageLoader />
      ) : (
        <div className={`space-y-4 ${hasMounted ? '' : 'opacity-0'} transition-opacity duration-500`}>
          {/* Top 3 Champions Podium (Persona/Ramayana Celestial Styling) */}
          {!isEmpty && leaderboard.length > 0 && (
            <ScoreboardPodium
              topEntries={leaderboard.slice(0, 3)}
              recentSolvesMap={recentSolvesMap}
              firstBloodMode={firstBloodMode}
            />
          )}

          {!isAllView && stableLeaderboard.length > 0 && !isEmpty && (
            <div>
              <ScoreboardChart
                leaderboard={stableLeaderboard.length > 0 ? stableLeaderboard : leaderboard}
                isDark={isDark}
                startDate={chartStartDate}
              />
            </div>
          )}

          <div>
            {isEmpty ? (
              <SurfaceCard variant="interactive">
                <CardContent>
                  <EmptyState
                    icon={<Trophy className="w-full h-full text-blue-500" />}
                    title="No challenges solved yet."
                    description={
                      <>
                        No submissions yet for this event. Start solving challenges and claim the top spot.
                        <Rocket size={14} className="inline-block ml-1 text-blue-400/70" />
                      </>
                    }
                    containerHeight="py-12"
                    action={
                      <Link
                        href="/challenges"
                        className={`inline-flex items-center gap-2 px-6 py-2.5 text-white text-sm font-semibold rounded-xl shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 ${THEME_PRIMARY_BG_CLASS} ${THEME_PRIMARY_BG_HOVER_CLASS}`}
                      >
                        Explore Challenges
                      </Link>
                    }
                />
                </CardContent>
              </SurfaceCard>
            ) : (
              <ScoreboardTable
                leaderboard={leaderboard}
                currentUsername={user?.username}
                eventId={eventParam}
                scoreColumnLabel={firstBloodMode ? 'First Blood' : undefined}
                scoreColumnRenderer={(entry) => entry.score}
                onShowAll={isAllView ? undefined : () => setView('all')}
                missingLabel={isAllView ? 'Not ranked yet' : 'Not in top 100'}
                recentSolvesMap={recentSolvesMap}
              />
            )}
          </div>
        </div>
      )}
    </PageBackground>
  )
}
