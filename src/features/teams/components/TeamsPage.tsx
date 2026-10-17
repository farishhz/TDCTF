'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { AlertTriangle, Users, UserPlus, Sparkles, ShieldCheck } from 'lucide-react'
import toast from 'react-hot-toast'
import { isValidTeamName } from '@/features/auth'

import Loader from '@/shared/components/Loader'
import PageLoader from '@/shared/components/PageLoader'
import ConfirmDialog from '@/shared/components/ConfirmDialog'
import PageBackground from '@/shared/components/PageBackground'
import { Button, Input, Card, CardHeader, CardTitle, CardContent } from '@/shared/ui'
import {
  PAGE_MAIN_CONTAINER_4XL,
  SURFACE_GLASS_CARD_COMPACT_CLASS,
  SURFACE_GLASS_CARD_INTERACTIVE_BLUE_CLASS,
  SURFACE_GLASS_INPUT_CLASS,
  THEME_PRIMARY_SELECTION_CLASS,
  TYPO_PAGE_TITLE_CLASS,
  TYPO_SECTION_TITLE_CLASS,
  TYPO_MUTED_CLASS
} from '@/shared/styles'
import { useAuth } from '@/shared/contexts/AuthContext'
import { useEventContext } from '@/features/events/contexts/EventContext'
import { APP } from '@/config'

import TeamPageContent from './TeamPageContent'
import { useMyTeam } from '../hooks/useMyTeam'
import { useTeamEvents } from '../hooks/useTeamEvents'
import { TeamMember } from '../types'
import { cn } from '@/shared/lib/utils'

export default function TeamsPage() {
  const { user, loading: authLoading } = useAuth()
  const router = useRouter()
  const { startedEvents, selectedEvent, setSelectedEvent } = useEventContext()

  const [teamName, setTeamName] = useState('')
  const [inviteCode, setInviteCode] = useState('')

  const [confirmOpen, setConfirmOpen] = useState(false)
  const [confirmMessage, setConfirmMessage] = useState('Are you sure?')
  const [confirmExpected, setConfirmExpected] = useState<string | null>(null)
  const [confirmInput, setConfirmInput] = useState('')
  const confirmActionRef = useRef<() => Promise<void> | void>(() => { })

  // First check if user is logged in
  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/login')
    }
  }, [authLoading, user, router])

  // Get data using hooks
  const [tempSolvedEventIds, setTempSolvedEventIds] = useState<string[]>([])
  const [tempHasMainSolved, setTempHasMainSolved] = useState<boolean>(false)

  const { teamEvents, showMainOption, effectiveSelectedEvent } = useTeamEvents(
    startedEvents,
    tempSolvedEventIds,
    tempHasMainSolved,
    selectedEvent
  )

  const {
    loading,
    busy,
    team,
    members,
    summary,
    challenges,
    solvedEventIds,
    hasMainSolved,
    initialLoading,
    canManage,
    handleCreateTeam,
    handleJoinTeam,
    handleLeaveTeam,
    handleDeleteTeam,
    handleRegenerateInvite,
    handleKickMember,
    handleTransferCaptain,
    handleRenameTeam
  } = useMyTeam(user, effectiveSelectedEvent)

  // Sync back solved data to useTeamEvents
  useEffect(() => {
    setTempSolvedEventIds(solvedEventIds)
    setTempHasMainSolved(hasMainSolved)
  }, [solvedEventIds, hasMainSolved])

  // Stable states to prevent DOM swap flicker
  const [stableTeam, setStableTeam] = useState<any>(null)
  const [stableMembers, setStableMembers] = useState<any[]>([])
  const [stableSummary, setStableSummary] = useState<any>(null)
  const [stableChallenges, setStableChallenges] = useState<any[]>([])

  useEffect(() => {
    requestAnimationFrame(() => {
      setStableTeam(team)
      setStableMembers(members)
      setStableSummary(summary)
      setStableChallenges(challenges)
    })
  }, [team, members, summary, challenges])

  const onCreateTeam = async () => {
    const trimmed = teamName.trim()
    const nameError = isValidTeamName(trimmed)
    if (nameError) {
      toast.error(nameError)
      return
    }
    await handleCreateTeam(trimmed)
    setTeamName('')
  }

  const onJoinTeam = async () => {
    await handleJoinTeam(inviteCode)
    setInviteCode('')
  }

  const onLeaveTeamClick = () => {
    if (!team) return
    setConfirmMessage('Leave this team?')
    setConfirmExpected('leave this team')
    setConfirmInput('')
    confirmActionRef.current = handleLeaveTeam
    setConfirmOpen(true)
  }

  const onDeleteTeamClick = () => {
    if (!team) return
    setConfirmMessage('Delete this team? This cannot be undone.')
    setConfirmExpected('delete this team')
    setConfirmInput('')
    confirmActionRef.current = () => handleDeleteTeam(team.id)
    setConfirmOpen(true)
  }

  const onRegenerateInviteClick = () => {
    if (!team) return
    setConfirmMessage('Regenerate invite code? Old code will be invalid.')
    setConfirmExpected(null)
    setConfirmInput('')
    confirmActionRef.current = () => handleRegenerateInvite(team.id)
    setConfirmOpen(true)
  }

  const onCopyInvite = async () => {
    if (!team?.invite_code) return
    try {
      await navigator.clipboard.writeText(team.invite_code)
      toast.success('Invite code copied.')
    } catch {
      toast.error('Failed to copy invite code.')
    }
  }

  const onKickMemberClick = (member: TeamMember) => {
    if (!team) return
    setConfirmMessage(`Kick ${member.username} from the team?`)
    setConfirmExpected(null)
    setConfirmInput('')
    confirmActionRef.current = () => handleKickMember(team.id, member)
    setConfirmOpen(true)
  }

  const onTransferCaptainClick = (member: TeamMember) => {
    if (!team) return
    setConfirmMessage(`Transfer captain role to ${member.username}? You will become a regular member.`)
    setConfirmExpected('transfer captain')
    setConfirmInput('')
    confirmActionRef.current = () => handleTransferCaptain(team.id, member)
    setConfirmOpen(true)
  }

  const onRenameTeamInternal = (newName: string, pictureUrl?: string | null) => {
    if (!team) return Promise.resolve({ success: false, error: 'No team' })
    return handleRenameTeam(team.id, newName, pictureUrl)
  }

  if (!APP.teams.enabled) {
    router.replace('/challenges')
    return null
  }

  if (authLoading) return <Loader fullscreen />

  if (!user) return null

  return (
    <PageBackground selectionClassName={THEME_PRIMARY_SELECTION_CLASS}>
      <div className={cn(PAGE_MAIN_CONTAINER_4XL, "space-y-4")}>
        {initialLoading ? <PageLoader /> : (
          <>
            {loading && team && (
              <div className="fixed top-20 right-8 z-50 opacity-70 pointer-events-none">
                <Loader />
              </div>
            )}

            {!team ? (
              <div className="grid grid-cols-1 items-start gap-6 pt-2 md:grid-cols-[minmax(0,0.9fr)_minmax(320px,0.75fr)]">
                <div className="space-y-4 p-5 sm:p-6 rounded-2xl border border-[#d8a856]/30 bg-gradient-to-b from-[#180e07]/90 via-[#0e0704]/95 to-[#080402]/98 shadow-[0_12px_40px_rgba(0,0,0,0.85)] relative overflow-hidden">
                  <div
                    className="absolute -right-8 -bottom-8 w-44 h-44 pointer-events-none opacity-[0.05] bg-contain bg-no-repeat bg-center select-none"
                    style={{ backgroundImage: `url('/assets/wheel-emblem-Ck8lZNVB.webp')` }}
                  />
                  <div className="space-y-2 relative z-10">
                    <h2 className={cn(TYPO_PAGE_TITLE_CLASS, "font-cinzel text-white leading-tight")}>
                      Bentuk Aliansi untuk <span className="text-[#ffd282]">Penaklukan Akbar.</span>
                    </h2>
                    <p className="text-sm leading-6 text-[#cfc2ad]">
                      Bergabunglah dengan armada ksatria yang ada atau bangun legiun elitmu sendiri. Bersatu menembus benteng, berjaya bersama.
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-4 pt-1 relative z-10">
                    <div className="flex items-center gap-3 p-3.5 rounded-xl border border-[#d8a856]/25 bg-[#120a05]/80">
                      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#ffd282]/10 text-[#ffd282] border border-[#d8a856]/30">
                        <Users size={18} />
                      </div>
                      <div>
                        <p className="text-[10px] uppercase font-cinzel tracking-wider text-[#a9927d]">Kolaborasi</p>
                        <p className="text-sm font-bold text-white font-cinzel">Sinergi Bendera</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-3.5 rounded-xl border border-[#d8a856]/25 bg-[#120a05]/80">
                      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#e7a83e]/10 text-[#e7a83e] border border-[#e7a83e]/30">
                        <ShieldCheck size={18} />
                      </div>
                      <div>
                        <p className="text-[10px] uppercase font-cinzel tracking-wider text-[#a9927d]">Kompetisi</p>
                        <p className="text-sm font-bold text-white font-cinzel">Peringkat Armada</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  <Card className="rounded-2xl border border-[#d8a856]/30 bg-[#0c0704]/90 shadow-[0_10px_35px_rgba(0,0,0,0.8)]">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 font-cinzel font-bold text-white tracking-wide">
                        <Sparkles size={16} className="text-[#ffd282]" /> Dirikan Tim Baru
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <form onSubmit={(e) => { e.preventDefault(); onCreateTeam() }}>
                        <div className="space-y-2">
                          <label className="ml-1 text-[10px] font-cinzel uppercase tracking-widest text-[#a9927d]">Nama Tim</label>
                          <Input
                            value={teamName}
                            onChange={(e) => setTeamName(e.target.value)}
                            placeholder="Contoh: KsatriaAyodhya, GarudaSiber..."
                            disabled={busy}
                            className="bg-[#120a05] border-[#d8a856]/30 text-[#f3e7cb] placeholder:text-[#a9927d]/50 focus:border-[#ffd282]"
                          />
                        </div>
                        <Button
                          type="submit"
                          disabled={busy || !teamName.trim()}
                          className="mt-4 h-10 w-full font-cinzel font-bold uppercase tracking-widest bg-gradient-to-r from-[#ffd282] to-[#e7a83e] text-black hover:brightness-110 shadow-lg shadow-[#d8a856]/20 border-none"
                        >
                          Bentuk Tim
                        </Button>
                      </form>
                    </CardContent>
                  </Card>

                  <div className="relative py-2">
                    <div className="absolute inset-0 flex items-center">
                      <span className="w-full border-t border-[#d8a856]/20" />
                    </div>
                    <div className="relative flex justify-center text-[10px] uppercase">
                      <span className="bg-[#0c0704] px-3 py-0.5 rounded-full border border-[#d8a856]/30 text-[#a9927d] font-cinzel font-bold tracking-[0.2em]">Atau Masuk Melalui Undangan</span>
                    </div>
                  </div>

                  <Card className="rounded-2xl border border-[#d8a856]/30 bg-[#0c0704]/90 shadow-[0_10px_35px_rgba(0,0,0,0.8)]">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 font-cinzel font-bold text-white tracking-wide">
                        <UserPlus size={16} className="text-[#ffd282]" /> Masukkan Kode Undangan
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <form onSubmit={(e) => { e.preventDefault(); onJoinTeam() }}>
                        <Input
                          value={inviteCode}
                          onChange={(e) => setInviteCode(e.target.value)}
                          placeholder="Tempel kode di sini..."
                          disabled={busy}
                          className="bg-[#120a05] border-[#d8a856]/30 text-[#ffd282] font-mono text-center tracking-widest placeholder:text-[#a9927d]/40 focus:border-[#ffd282]"
                        />
                        <Button
                          type="submit"
                          disabled={busy || !inviteCode.trim()}
                          variant="secondary"
                          className="mt-4 h-10 w-full font-cinzel font-bold uppercase tracking-widest border border-[#d8a856]/30 bg-[#140b05] text-[#ffd282] hover:bg-[#ffd282]/15 hover:border-[#ffd282]/50 transition-all"
                        >
                          Bergabung ke Tim
                        </Button>
                      </form>
                    </CardContent>
                  </Card>
                </div>
              </div>
            ) : (
              <TeamPageContent
                key={effectiveSelectedEvent}
                team={stableTeam || team}
                members={stableMembers.length > 0 ? stableMembers : members}
                summary={stableSummary || summary}
                challenges={stableChallenges.length > 0 ? stableChallenges : challenges}
                currentUserId={user.id}
                canManage={canManage}
                busy={busy}
                showManageActions
                onRenameTeam={onRenameTeamInternal}
                onCopyInvite={onCopyInvite}
                onRegenerateInvite={onRegenerateInviteClick}
                onLeaveTeam={onLeaveTeamClick}
                onDeleteTeam={onDeleteTeamClick}
                onKickMember={onKickMemberClick}
                onTransferCaptain={onTransferCaptainClick}

                effectiveSelectedEvent={effectiveSelectedEvent}
                setSelectedEvent={setSelectedEvent}
                teamEvents={teamEvents as any}
                showMainOption={showMainOption}
                onBack={() => router.back()}
              />
            )}
          </>
        )}
      </div>

      <ConfirmDialog
        open={confirmOpen}
        onOpenChange={(open) => {
          if (!open) {
            setConfirmInput('')
            setConfirmExpected(null)
            setConfirmMessage('Are you sure?')
          }
          setConfirmOpen(open)
        }}
        variant="destructive"
        icon={<AlertTriangle className="h-8 w-8 text-red-500" />}
        title="Confirm"
        description={confirmMessage}
        verificationText={confirmExpected ?? undefined}
        verificationValue={confirmInput}
        onVerificationValueChange={setConfirmInput}
        onConfirm={async () => {
          await confirmActionRef.current?.()
        }}
        confirmLabel="Confirm Action"
        cancelLabel="Cancel"
      />
    </PageBackground>
  )
}
