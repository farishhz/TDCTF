import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Trophy, TrendingUp } from 'lucide-react'
import { Button } from '@/shared/ui/button'
import { LeaderboardEntry } from '@/shared/types'
import { cn } from '@/shared/lib/utils'
import { ImageWithFallback } from '@/shared/components'
import {
  BaseScoreboardCard,
  BaseScoreboardColumn,
  BaseScoreboardRankBadge,
  BaseScoreboardTable,
} from './base'

interface ScoreboardTableProps {
  leaderboard: LeaderboardEntry[]
  currentUsername?: string
  /** Optional event filter to include when linking to the full scoreboard */
  eventId?: string | null | 'all'
  /** Optional label to show for the score column (defaults to "Score") */
  scoreColumnLabel?: string
  /** Optional renderer for the score column; receives the entry and should return a node */
  scoreColumnRenderer?: (entry: LeaderboardEntry) => React.ReactNode
  /** Callback to trigger when showing all entries */
  onShowAll?: () => void
  /** Custom label for missing rank badge */
  missingLabel?: string
  /** Map of username to recent solves count */
  recentSolvesMap?: Map<string, number>
  /** Offset used when rendering paged/exported rank ranges */
  rankOffset?: number
}

const ScoreboardTable: React.FC<ScoreboardTableProps> = ({
  leaderboard,
  currentUsername,
  eventId,
  scoreColumnLabel,
  scoreColumnRenderer,
  onShowAll,
  missingLabel,
  recentSolvesMap,
  rankOffset = 0,
}) => {
  const currentUserIndex = currentUsername
    ? leaderboard.findIndex((entry) => entry.username === currentUsername)
    : -1
  const currentUserEntry = currentUserIndex >= 0 ? leaderboard[currentUserIndex] : null
  const currentUserRank = currentUserEntry ? currentUserIndex + 1 : null
  const rowHref = currentUserRank ? `#scoreboard-row-${currentUserRank}` : null
  const resolvedScoreLabel = scoreColumnLabel ?? 'Score'

  const columns: BaseScoreboardColumn<LeaderboardEntry>[] = [
    {
      key: 'rank',
      header: 'Rank',
      headerClassName: 'w-16 text-center',
      render: (_entry, index) => {
        const actualRank = rankOffset + index + 1
        if (actualRank === 1) {
          return (
            <div className="flex items-center justify-center">
              <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-gradient-to-r from-amber-400 to-yellow-500 text-black font-black text-xs shadow-[0_0_10px_rgba(245,158,11,0.5)]">
                1
              </span>
            </div>
          )
        }
        if (actualRank === 2) {
          return (
            <div className="flex items-center justify-center">
              <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-gradient-to-r from-slate-200 to-gray-400 text-black font-black text-xs shadow-[0_0_8px_rgba(203,213,225,0.4)]">
                2
              </span>
            </div>
          )
        }
        if (actualRank === 3) {
          return (
            <div className="flex items-center justify-center">
              <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-gradient-to-r from-amber-700 to-orange-700 text-white font-black text-xs shadow-[0_0_8px_rgba(180,83,9,0.4)]">
                3
              </span>
            </div>
          )
        }
        return <span className="font-mono font-bold text-neutral-400">#{actualRank}</span>
      },
    },
    {
      key: 'user',
      header: 'User',
      render: (entry) => {
        const isCurrentUser = entry.username === currentUsername
        const recentCount = recentSolvesMap?.get(entry.username)

        return (
          <div className="flex items-center gap-2">
            <ImageWithFallback
              src={entry.picture}
              size={24}
              className="h-6 w-6 rounded-md shadow-sm border border-gray-200/20 dark:border-gray-800/35"
            />
            <Link
              href={`/user/${encodeURIComponent(entry.username)}`}
              className={cn(
                'block max-w-[120px] truncate whitespace-nowrap font-medium transition-colors hover:text-blue-600 hover:underline dark:hover:text-blue-400 md:max-w-xs',
                isCurrentUser && 'text-blue-700 dark:text-blue-300'
              )}
              title={entry.username}
            >
              {entry.username}
            </Link>
            {entry.tags && entry.tags.length > 0 && (
              <div className="flex flex-wrap gap-1 items-center">
                {entry.tags.map((tag: string) => (
                  <span
                    key={tag}
                    className="inline-flex items-center text-[9px] font-bold px-1.5 py-0.5 rounded bg-blue-100/80 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300 font-mono border border-blue-500/10"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
            {!!recentCount && recentCount > 0 && (
              <span
                className="inline-flex shrink-0 items-center gap-0.5 rounded-full bg-green-500/10 px-1.5 py-0.5 text-[10px] font-bold text-green-600 dark:bg-green-500/20 dark:text-green-400"
                title={`Solved ${recentCount} challenges recently`}
              >
                <TrendingUp size={10} />
                {recentCount}
              </span>
            )}
          </div>
        )
      },
    },
    {
      key: 'score',
      header: resolvedScoreLabel,
      headerClassName: 'w-24 text-center',
      cellClassName: 'w-24 text-center font-semibold text-gray-900 dark:text-white',
      render: (entry) => scoreColumnRenderer ? scoreColumnRenderer(entry) : entry.score,
    },
  ]

  return (
    <BaseScoreboardCard
      title="Ranking"
      icon={Trophy}
      action={
        currentUsername ? (
          <BaseScoreboardRankBadge
            label="Your Rank"
            rank={currentUserRank}
            score={currentUserEntry?.score}
            scoreLabel={resolvedScoreLabel}
            rowHref={rowHref}
            missingLabel={missingLabel ?? 'Not ranked yet'}
          />
        ) : null
      }
      contentClassName="p-0"
    >
      <BaseScoreboardTable
        entries={leaderboard}
        columns={columns}
        getRowKey={(entry) => entry.username}
        getRowId={(_entry, index) => `scoreboard-row-${rankOffset + index + 1}`}
        getRowClassName={(entry) =>
          entry.username === currentUsername
            ? 'bg-blue-50/60 font-semibold dark:bg-blue-900/20'
            : undefined
        }
      />
    </BaseScoreboardCard>
  )
}

export default ScoreboardTable
