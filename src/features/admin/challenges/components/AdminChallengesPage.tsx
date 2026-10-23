"use client"

import React, { useEffect, useState, useMemo } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import toast from 'react-hot-toast'

import { useAuth } from '@/shared/contexts/AuthContext'
import { useCategories } from '@/shared/contexts/CategoriesContext'
import { DEFAULT_CATEGORY_NAMES } from '@/shared/constants/categories'
import APP from '@/config'
import ConfirmDialog from '@/shared/components/ConfirmDialog'

import ChallengeListPanel from './ChallengeListPanel'
import ChallengeFormDialogHost from './ChallengeFormDialogHost'
import { FlagPreviewDialog } from './FlagPreviewDialog'
import RepostModal from './RepostModal'
import ScheduleModal from './ScheduleModal'
import { BulkImportDialog } from './BulkImportDialog'
import { useAdminChallengesData } from '../hooks/useAdminChallengesData'
import { useChallengeForm } from '../hooks/useChallengeForm'
import { getAdminScope, getEvents, getFilteredAdminChallenges } from '../lib'
import type { AdminChallengeEventId, AdminChallengeFilterState, Challenge } from '../types'
import { AdminContentLoading, AdminPageShell } from '../../ui'

function getDefaultManagedEventId(scope: { is_global_admin: boolean; event_ids: string[] } | null, events: Array<{ id: string }>) {
  if (scope?.is_global_admin) return null
  const allowedIds = new Set(scope?.event_ids ?? [])
  return events.find((event) => allowedIds.has(String(event.id)))?.id ?? null
}

export default function AdminChallengesPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { user, loading: authLoading } = useAuth()
  const { categories: dbCategories } = useCategories()

  const {
    challenges,
    events,
    adminScope,
    scheduledJobsMap,
    isLoading: dataLoading,
    isRefreshing,
    initAdminData,
    toggleChallengeActive,
    toggleChallengeMaintenance,
    removeChallenge,
    removeChallengesBulk
  } = useAdminChallengesData()

  const challengeForm = useChallengeForm()
  const {
    resetForm,
    loadChallengeForEdit,
    flagPreviewOpen,
    setFlagPreviewOpen,
    fetchedFlag,
    setFetchedFlag,
    handleViewFlag,
  } = challengeForm

  // Local Page State
  const [openForm, setOpenForm] = useState(false)
  const [openBulkImport, setOpenBulkImport] = useState(false)
  const [confirmOpen, setConfirmOpen] = useState(false)
  const [bulkConfirmOpen, setBulkConfirmOpen] = useState(false)
  const [selectedIds, setSelectedIds] = useState<string[]>([])
  const [pendingDelete, setPendingDelete] = useState<Challenge | null>(null)
  const [repostTarget, setRepostTarget] = useState<Challenge | null>(null)
  const [scheduleTarget, setScheduleTarget] = useState<Challenge | null>(null)
  const [eventId, setEventId] = useState<AdminChallengeEventId>('all')
  const [filters, setFilters] = useState<AdminChallengeFilterState>({
    category: "all",
    difficulty: "all",
    search: "",
    scope: "all",
    visibility: "all",
    service: "all",
    sortBy: "points_desc",
  })

  const isGlobalAdmin = adminScope?.is_global_admin ?? false

  // URL Params Effect
  useEffect(() => {
    if (authLoading) return
    if (!user) {
      router.push('/challenges')
      return
    }

    const init = async () => {
      const allChallenges = await initAdminData()

      const urlEvent = searchParams.get('event')
      const urlAdd = searchParams.get('add') === '1'
      const resolvedUrlEvent = urlEvent === 'main' ? null : urlEvent
      const scope = await getAdminScope()
      const eventList = await getEvents()
      const defaultManagedEventId = getDefaultManagedEventId(scope, eventList)
      const allowedEventSet = new Set(scope.event_ids ?? [])
      const canUseUrlEvent = scope.is_global_admin
        || (typeof resolvedUrlEvent === 'string' && allowedEventSet.has(resolvedUrlEvent))

      if (urlEvent) {
        setEventId(canUseUrlEvent ? resolvedUrlEvent : (defaultManagedEventId ?? 'all'))
      }
      if (urlAdd) {
        const addEventId = canUseUrlEvent && resolvedUrlEvent && resolvedUrlEvent !== 'all'
          ? resolvedUrlEvent
          : (resolvedUrlEvent === 'all' ? '' : defaultManagedEventId)
        resetForm({ event_id: addEventId })
        setOpenForm(true)
      }

      const urlEdit = searchParams.get('edit')
      if (urlEdit) {
        const target = allChallenges?.find((c: Challenge) => c.id === urlEdit)
        if (target) {
          await loadChallengeForEdit(target)
          setOpenForm(true)
        }
      }
    }

    init()
  }, [user, authLoading, searchParams, initAdminData, router, resetForm])

  // Handlers
  const handleOpenAdd = () => {
    const defaultEventId = eventId === 'all' ? '' : eventId
    resetForm({ event_id: defaultEventId })
    setOpenForm(true)
  }

  const handleOpenEdit = async (c: Challenge) => {
    await loadChallengeForEdit(c)
    setOpenForm(true)
  }

  const handleAskDelete = (id: string) => {
    const ch = challenges.find(c => c.id === id)
    if (ch) {
      setPendingDelete(ch)
      setConfirmOpen(true)
    }
  }

  const handleConfirmDelete = async () => {
    if (pendingDelete) {
      const ok = await removeChallenge(pendingDelete.id)
      if (ok) {
        setSelectedIds(prev => prev.filter(id => id !== pendingDelete.id))
      }
    }
  }

  const handleToggleSelect = (id: string) => {
    setSelectedIds(prev =>
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    )
  }

  const handleToggleSelectAll = () => {
    const filteredIds = filteredChallenges.map(c => c.id)
    const isAllSelected = filteredIds.length > 0 && filteredIds.every(id => selectedIds.includes(id))
    if (isAllSelected) {
      setSelectedIds(prev => prev.filter(id => !filteredIds.includes(id)))
    } else {
      setSelectedIds(prev => Array.from(new Set([...prev, ...filteredIds])))
    }
  }

  const handleClearSelection = () => {
    setSelectedIds([])
  }

  const handleAskBulkDelete = () => {
    if (selectedIds.length > 0) {
      setBulkConfirmOpen(true)
    }
  }

  const handleConfirmBulkDelete = async () => {
    if (selectedIds.length === 0) return
    const res = await removeChallengesBulk(selectedIds)
    if (res.successful.length > 0) {
      setSelectedIds(prev => prev.filter(id => !res.successful.includes(id)))
    }
  }

  // Memoized Filtered List
  const filteredChallenges = useMemo(() => {
    return getFilteredAdminChallenges({
      challenges,
      adminScope,
      isGlobalAdmin,
      eventId,
      filters,
      categoryOrder: dbCategories.map(c => c.name),
    })
  }, [challenges, adminScope, isGlobalAdmin, eventId, filters, dbCategories])

  const availableCategories = useMemo(() => {
    const fromDb = dbCategories.map(c => c.name).filter(Boolean)
    const fromChalls = Array.from(new Set(challenges.map(c => (c.category || '').split('/')[0]))).filter(Boolean)
    const combined = Array.from(new Set([...fromDb, ...fromChalls]))
    return combined.length > 0 ? combined : DEFAULT_CATEGORY_NAMES
  }, [dbCategories, challenges])

  if (authLoading || (dataLoading && !adminScope)) return <AdminContentLoading variant="challenges" />
  if (!user) return null

  if (dataLoading) {
    return (
      <AdminPageShell>
        <AdminContentLoading variant="challenges" />
      </AdminPageShell>
    )
  }

  return (
    <>
      <AdminPageShell>
        <div className="min-w-0">
          <ChallengeListPanel
            challenges={challenges}
            filteredChallenges={filteredChallenges}
            events={events}
            filters={filters}
            selectedEventId={eventId}
            isRefreshing={isRefreshing}
            isGlobalAdmin={isGlobalAdmin}
            scheduledJobsMap={scheduledJobsMap}
            selectedIds={selectedIds}
            onToggleSelect={handleToggleSelect}
            onToggleSelectAll={handleToggleSelectAll}
            onClearSelection={handleClearSelection}
            onBulkDelete={handleAskBulkDelete}
            onFiltersChange={setFilters}
            onEventChange={setEventId}
            onAdd={handleOpenAdd}
            onOpenBulkImport={() => setOpenBulkImport(true)}
            onEdit={handleOpenEdit}
            onDelete={handleAskDelete}
            onViewFlag={handleViewFlag}
            onToggleMaintenance={toggleChallengeMaintenance}
            onToggleActive={toggleChallengeActive}
            onRepost={(c) => setRepostTarget(c)}
            onSchedule={(c) => setScheduleTarget(c)}
          />
        </div>
      </AdminPageShell>

      <ChallengeFormDialogHost
        open={openForm}
        onOpenChange={setOpenForm}
        challengeForm={challengeForm}
        categories={availableCategories}
        events={events}
        hideMainEventOption={!isGlobalAdmin}
        onSubmitSuccess={() => { initAdminData(true) }}
      />

      <BulkImportDialog
        open={openBulkImport}
        onOpenChange={setOpenBulkImport}
        events={events}
        categories={availableCategories}
        currentEventId={eventId}
        onSuccess={() => { initAdminData(true) }}
      />

      <ConfirmDialog
        open={confirmOpen}
        onOpenChange={setConfirmOpen}
        title="Delete Challenge"
        variant="destructive"
        description="Are you sure you want to delete this challenge? This action cannot be undone."
        verificationText={pendingDelete?.title}
        confirmLabel="Delete"
        onConfirm={handleConfirmDelete}
      />
      <ConfirmDialog
        open={bulkConfirmOpen}
        onOpenChange={setBulkConfirmOpen}
        title="Delete Selected Challenges"
        variant="destructive"
        description={`Are you sure you want to delete ${selectedIds.length} challenge(s)? This action cannot be undone and will permanently remove all associated submissions, hints, and data.`}
        verificationText={selectedIds.length > 1 ? "delete" : undefined}
        verificationPlaceholder="Type 'delete' to confirm"
        confirmLabel={`Delete ${selectedIds.length} Challenges`}
        onConfirm={handleConfirmBulkDelete}
      />
      <FlagPreviewDialog
        open={flagPreviewOpen}
        onOpenChange={(v) => {
          if (!v) {
            setFlagPreviewOpen(false);
            setFetchedFlag(null);
          }
        }}
        fetchedFlag={fetchedFlag}
      />
      <RepostModal
        open={!!repostTarget}
        onOpenChange={(v) => { if (!v) setRepostTarget(null) }}
        challenge={repostTarget}
        onSuccess={() => initAdminData(true)}
      />
      <ScheduleModal
        open={!!scheduleTarget}
        onOpenChange={(v) => { if (!v) setScheduleTarget(null) }}
        challenge={scheduleTarget}
        existingScheduledAt={scheduleTarget?.id ? scheduledJobsMap[scheduleTarget.id] : undefined}
        onSuccess={() => initAdminData(true)}
      />
    </>
  )
}
