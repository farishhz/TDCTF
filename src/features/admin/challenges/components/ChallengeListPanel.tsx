import React from 'react'
import { motion } from 'framer-motion'
import { Loader2, Upload, Trash2 } from 'lucide-react'
import { Button } from '@/shared/ui'
import { AdminDataSurface, AdminEmptyState, AdminListSurface, AdminStickyToolbar } from '@/features/admin/ui'
import AdminChallengesToolbar from './AdminChallengesToolbar'
import ChallengeListItem from './ChallengeListItem'
import type { AdminChallengeEventId, AdminChallengeFilterState, Challenge, Event } from '../types'
import APP from '@/config'
import { useCategories } from '@/shared/contexts/CategoriesContext'
import { buildFuzzyOrderedList } from '@/features/challenges/lib/challenge-utils'

interface ChallengeListPanelProps {
  challenges: Challenge[]
  filteredChallenges: Challenge[]
  events: Event[]
  filters: AdminChallengeFilterState
  selectedEventId: AdminChallengeEventId
  isRefreshing: boolean
  isGlobalAdmin: boolean
  scheduledJobsMap?: Record<string, string>
  selectedIds?: string[]
  onToggleSelect?: (id: string) => void
  onToggleSelectAll?: () => void
  onClearSelection?: () => void
  onBulkDelete?: () => void
  onFiltersChange: React.Dispatch<React.SetStateAction<AdminChallengeFilterState>>
  onEventChange: (eventId: AdminChallengeEventId) => void
  onAdd: () => void
  onOpenBulkImport?: () => void
  onEdit: (challenge: Challenge) => void
  onDelete: (id: string) => void
  onViewFlag: (id: string) => void
  onToggleActive: (id: string, checked: boolean) => Promise<unknown>
  onToggleMaintenance: (id: string, checked: boolean) => Promise<unknown>
  onRepost?: (challenge: Challenge) => void
  onSchedule?: (challenge: Challenge) => void
}

const ChallengeListPanel: React.FC<ChallengeListPanelProps> = ({
  challenges,
  filteredChallenges,
  events,
  filters,
  selectedEventId,
  isRefreshing,
  isGlobalAdmin,
  scheduledJobsMap,
  selectedIds = [],
  onToggleSelect,
  onToggleSelectAll,
  onClearSelection,
  onBulkDelete,
  onFiltersChange,
  onEventChange,
  onAdd,
  onOpenBulkImport,
  onEdit,
  onDelete,
  onViewFlag,
  onToggleActive,
  onToggleMaintenance,
  onRepost,
  onSchedule,
}) => {
  const headerActions = (
    <div className="flex items-center gap-2">
      {onOpenBulkImport && (
        <Button
          onClick={onOpenBulkImport}
          variant="outline"
          size="sm"
          className="rounded-xl flex items-center gap-1.5 border-emerald-500/30 hover:border-emerald-500/60 text-emerald-600 dark:text-emerald-400"
        >
          <Upload className="w-3.5 h-3.5" />
          Import Challenges
        </Button>
      )}
      <Button onClick={onAdd} size="sm" className="rounded-xl">+ Add Challenge</Button>
    </div>
  )

  const syncStatus = isRefreshing ? (
    <p className="inline-flex items-center gap-1.5 text-xs text-orange-500">
      <Loader2 className="h-3 w-3 animate-spin" />
      Synchronizing...
    </p>
  ) : null

  const { categories: dbCategories } = useCategories()
  const rawCategories = Array.from(new Set(challenges.map(c => (c.category || '').split('/')[0]))).filter(Boolean)
  const categoryOrder = dbCategories.map(c => c.name)
  const sortedCategories = buildFuzzyOrderedList(categoryOrder, rawCategories)

  const rawDifficulties = Array.from(new Set(challenges.map(c => c.difficulty))).filter(Boolean)
  const difficultyOrder = Object.keys(APP.difficultyStyles)
  const normalizedDiffOrder = difficultyOrder.map(d => d.toLowerCase())
  const sortedDifficulties = [...rawDifficulties].sort((a, b) => {
    const normA = a.trim().toLowerCase()
    const normB = b.trim().toLowerCase()
    let idxA = normalizedDiffOrder.indexOf(normA)
    let idxB = normalizedDiffOrder.indexOf(normB)
    if (idxA === -1) idxA = normalizedDiffOrder.length
    if (idxB === -1) idxB = normalizedDiffOrder.length
    if (idxA !== idxB) return idxA - idxB
    return a.localeCompare(b)
  })

  const selectedCountInFilter = filteredChallenges.filter(c => selectedIds.includes(c.id)).length
  const isAllSelected = filteredChallenges.length > 0 && selectedCountInFilter === filteredChallenges.length
  const isSomeSelected = selectedCountInFilter > 0 && selectedCountInFilter < filteredChallenges.length
  const hasSelection = selectedIds.length > 0

  return (
    <motion.div className="order-1 xl:col-span-3" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
      <div className="w-full">
        <AdminDataSurface
          toolbar={(
            <AdminStickyToolbar
              filters={(
                <AdminChallengesToolbar
                  filters={filters}
                  onFiltersChange={onFiltersChange}
                  categories={sortedCategories}
                  difficulties={sortedDifficulties}
                  actions={headerActions}
                  status={syncStatus}
                  events={events}
                  selectedEventId={selectedEventId}
                  isGlobalAdmin={isGlobalAdmin}
                  onEventChange={onEventChange}
                  onClear={() => onFiltersChange({
                    category: "all",
                    difficulty: "all",
                    search: "",
                    scope: "all",
                    visibility: "all",
                    service: "all",
                    sortBy: "points_desc",
                  })}
                />
              )}
            />
          )}
          empty={filteredChallenges.length === 0 ? (
            <AdminEmptyState
              title="No challenges found"
              description="Try adjusting your filters or add a new challenge."
            />
          ) : null}
        >
          {filteredChallenges.length > 0 && onToggleSelectAll && (
            <div className="flex items-center justify-between px-5 py-2.5 bg-gray-50/80 dark:bg-gray-900/40 border-b border-gray-150 dark:border-gray-800 text-xs transition-colors">
              <div className="flex items-center gap-3">
                <label className="relative flex h-4 w-4 shrink-0 items-center justify-center cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={isAllSelected}
                    onChange={onToggleSelectAll}
                    className="peer sr-only"
                    aria-label={isAllSelected ? "Deselect all challenges" : "Select all challenges"}
                  />
                  <span
                    className={`flex h-4 w-4 items-center justify-center rounded border transition-all duration-150 ${
                      isAllSelected || isSomeSelected
                        ? "border-blue-600 bg-blue-600 dark:border-blue-500 dark:bg-blue-500"
                        : "border-gray-300 dark:border-gray-600 bg-white dark:bg-[#151b2a] hover:border-gray-400 dark:hover:border-gray-500"
                    }`}
                  >
                    {isAllSelected ? (
                      <svg
                        className="h-2.5 w-2.5 text-white"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    ) : isSomeSelected ? (
                      <svg
                        className="h-2.5 w-2.5 text-white"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <line x1="5" y1="12" x2="19" y2="12" />
                      </svg>
                    ) : null}
                  </span>
                </label>
                <span className="font-semibold text-gray-700 dark:text-gray-300">
                  {hasSelection
                    ? `${selectedCountInFilter} of ${filteredChallenges.length} selected`
                    : `Select all (${filteredChallenges.length})`}
                </span>
              </div>

              {hasSelection && (
                <div className="flex items-center gap-2">
                  {onClearSelection && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={onClearSelection}
                      className="h-7 px-2.5 text-xs text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
                    >
                      Clear
                    </Button>
                  )}
                  {onBulkDelete && (
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={onBulkDelete}
                      className="h-7 px-3 text-xs font-semibold rounded-lg flex items-center gap-1.5 bg-red-600 hover:bg-red-700 text-white shadow-sm"
                    >
                      <Trash2 size={13} />
                      <span>Delete Selected ({selectedIds.length})</span>
                    </Button>
                  )}
                </div>
              )}
            </div>
          )}

          <AdminListSurface>
            {filteredChallenges.map(challenge => (
              <ChallengeListItem
                key={challenge.id}
                challenge={challenge}
                scheduledAt={scheduledJobsMap?.[challenge.id]}
                isSelected={selectedIds.includes(challenge.id)}
                onToggleSelect={onToggleSelect}
                onEdit={onEdit}
                onDelete={onDelete}
                onViewFlag={onViewFlag}
                onToggleMaintenance={onToggleMaintenance}
                onToggleActive={onToggleActive}
                onRepost={onRepost}
                onSchedule={onSchedule}
              />
            ))}
          </AdminListSurface>
        </AdminDataSurface>
      </div>
    </motion.div>
  )
}

export default ChallengeListPanel
