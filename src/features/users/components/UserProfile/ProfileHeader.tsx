'use client'

import React, { useState, useEffect } from 'react'
import { CalendarDays, Clock3 } from 'lucide-react'
import { ImageWithFallback } from '@/shared/components'
import EventSelect from '@/features/events/components/EventSelect'
import SocialIcon from '@/features/users/components/ui/SocialIcon'
import { formatRelativeDate } from '@/shared/lib'
import { SurfaceCard } from '@/shared/ui'
import {
  TYPO_PAGE_TITLE_CLASS,
  TYPO_METADATA_CLASS
} from '@/shared/styles'
import { cn } from '@/shared/lib/utils'
import { usePresence } from '@/shared/contexts'
import { UserDetail, Badge } from '../../types'

/**
 * Sanitasi URL social media — hanya izinkan http/https ke domain publik.
 * Blokir javascript:, data:, dan protocol berbahaya lainnya.
 */
function sanitizeSocialUrl(url: string): string {
  if (!url?.trim()) return ''
  try {
    const parsed = new URL(url)
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.href
    }
    return ''
  } catch {
    return ''
  }
}

type ProfileHeaderProps = {
  userDetail: UserDetail
  avatarSrc: string | null
  badges: Badge[]
  effectiveSelectedEvent: string
  setSelectedEvent: (eventId: string) => void
  profileEvents: any[]
  showMainOption: boolean
  isCurrentUser: boolean
  authInfo: any[]
  refreshUserDetail: () => void
  onUpdateUserDetail: (detail: UserDetail) => void
}

export default function ProfileHeader({
  userDetail,
  avatarSrc,
  effectiveSelectedEvent,
  setSelectedEvent,
  profileEvents,
  showMainOption,
  isCurrentUser,
  authInfo,
  refreshUserDetail,
  onUpdateUserDetail
}: ProfileHeaderProps) {
  const { isUserOnline, getUserPresence } = usePresence()
  const isOnline = isUserOnline(userDetail.id)
  const presence = getUserPresence(userDetail.id)

  const effectiveLastActiveIso = React.useMemo(() => {
    const dbIso = userDetail.last_login_at
    const presenceIso = presence?.lastActiveAt
    if (!dbIso) return presenceIso || null
    if (!presenceIso) return dbIso
    const dbTime = new Date(dbIso).getTime()
    const presenceTime = new Date(presenceIso).getTime()
    return presenceTime > dbTime ? presenceIso : dbIso
  }, [userDetail.last_login_at, presence?.lastActiveAt])

  const isCurrentlyActive = isCurrentUser || isOnline
  const lastLoginText = isCurrentlyActive
    ? 'Just now'
    : effectiveLastActiveIso
    ? formatRelativeDate(effectiveLastActiveIso)
    : 'Never'

  return (
    <SurfaceCard
      variant="glass"
      padding="md"
      className="mx-auto flex w-full max-w-7xl flex-col gap-6 rounded-2xl md:flex-row md:items-start md:justify-between relative overflow-hidden border border-[#d8a856]/30 bg-gradient-to-b from-[#180e07]/95 via-[#0e0704]/98 to-[#080402]/98 shadow-[0_12px_45px_rgba(0,0,0,0.85)]"
    >
      {/* Top Banner Cyber Accent - Pinaka Celestial Glow & Sacred Wheel */}
      <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#ffd282]/10 via-[#d8a856]/5 to-transparent pointer-events-none" />
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#ffd282]/50 to-transparent pointer-events-none" />
      <div
        className="absolute -right-8 -top-8 w-56 h-56 pointer-events-none opacity-[0.07] bg-contain bg-no-repeat bg-center select-none"
        style={{ backgroundImage: `url('/assets/wheel-emblem-Ck8lZNVB.webp')` }}
      />

      <div className="relative z-10 flex w-full flex-1 flex-col gap-4 sm:flex-row sm:items-start sm:gap-6 pt-2">
        <div className="relative mx-auto sm:mx-0 shrink-0">
          <div className="relative flex h-24 w-24 overflow-hidden rounded-full border-2 border-[#ffd282]/50 shadow-[0_0_20px_rgba(255,210,130,0.25)] sm:h-28 sm:w-28 aspect-square ring-4 ring-[#d8a856]/20 group bg-[#120a05]">
            <ImageWithFallback
              src={avatarSrc || '/assets/dialogchar/rama_focused.webp'}
              alt={userDetail.username}
              size={128}
              className="!h-full !w-full object-cover transition-transform duration-300 group-hover:scale-105"
              fallbackBg="bg-[#1a0f07]"
            />
          </div>
          {/* Guardian Pinaka mini seal on avatar */}
          <div
            className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full border border-[#d8a856]/60 bg-[#080402] shadow-[0_0_8px_rgba(255,210,130,0.4)] flex items-center justify-center bg-cover bg-center"
            style={{ backgroundImage: `url('/assets/wheel-emblem-Ck8lZNVB.webp')` }}
            title="Lambang Ksatria Pinaka"
          />
        </div>

        <div className="flex min-w-0 flex-1 flex-col gap-3 text-center sm:text-left">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center sm:gap-4">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5 min-w-0">
              <h1
                className={cn(TYPO_PAGE_TITLE_CLASS, "leading-tight truncate text-2xl sm:text-3xl font-black font-cinzel text-[#ffd282] drop-shadow-[0_2px_8px_rgba(255,210,130,0.3)]")}
                title={userDetail.username}
              >
                {userDetail.username}
              </h1>

              {userDetail.is_admin ? (
                <span className="inline-flex items-center gap-1 text-[10px] font-cinzel font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#ffd282]/15 text-[#ffd282] border border-[#d8a856]/40 shadow-[0_0_12px_rgba(255,210,130,0.25)]">
                  PENGAWAS AGUNG
                </span>
              ) : null}

              {userDetail.tags && userDetail.tags.length > 0 && (
                <div className="flex flex-wrap items-center gap-1.5">
                  {userDetail.tags.map((tag: string) => (
                    <span
                      key={tag}
                      className="inline-flex items-center text-[10px] font-bold font-mono px-2 py-0.5 rounded-md bg-[#ffd282]/10 text-[#ffd282] border border-[#d8a856]/25"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>

            <EventSelect
              value={effectiveSelectedEvent}
              onChange={setSelectedEvent}
              events={profileEvents as any}
              showMain={showMainOption}
              className="w-full sm:min-w-[180px] md:w-[220px] bg-[#120a05] border-[#d8a856]/30 text-[#ffd282]"
              defaultValue="all"
              clearable
              getEventLabel={(ev: any) => String(ev?.name ?? ev?.title ?? 'Semua Event')}
            />
          </div>

          <p className="max-w-2xl text-sm leading-relaxed text-[#cfc2ad] font-medium italic border-l-2 border-[#ffd282]/40 pl-3">
            {userDetail.bio?.trim() || 'Belum ada biografi yang tercatat untuk ksatria ini.'}
          </p>

          <div className="flex w-full flex-col items-center justify-between gap-4 sm:flex-row sm:items-center pt-1">
            <div className="flex flex-wrap justify-center items-center gap-2 sm:justify-start">
              <span className={cn("inline-flex items-center gap-1.5 rounded-full border border-[#d8a856]/20 bg-[#120a05]/70 px-3 py-1 backdrop-blur-sm text-[#cfc2ad]", TYPO_METADATA_CLASS)}>
                <CalendarDays className="h-3.5 w-3.5 text-[#ffd282]" />
                Bergabung {userDetail.created_at ? formatRelativeDate(userDetail.created_at) : '-'}
              </span>
              <span className={cn("inline-flex items-center gap-1.5 rounded-full border border-[#d8a856]/20 bg-[#120a05]/70 px-3 py-1 backdrop-blur-sm text-[#cfc2ad]", TYPO_METADATA_CLASS)}>
                <Clock3 className="h-3.5 w-3.5 text-[#ffd282]" />
                Sinyal terakhir {lastLoginText}
              </span>
            </div>

            {userDetail.sosmed && (
              <div className="flex items-center gap-2">
                {userDetail.sosmed.linkedin?.trim() && (
                  <SocialIcon
                    type="linkedin"
                    href={sanitizeSocialUrl(
                      userDetail.sosmed.linkedin.startsWith('http')
                        ? userDetail.sosmed.linkedin
                        : `https://linkedin.com/in/${userDetail.sosmed.linkedin}`
                    )}
                    label="LinkedIn"
                    hideLabelOnMobile
                  />
                )}
                {userDetail.sosmed.instagram?.trim() && (
                  <SocialIcon
                    type="instagram"
                    href={sanitizeSocialUrl(
                      userDetail.sosmed.instagram.startsWith('http')
                        ? userDetail.sosmed.instagram
                        : `https://instagram.com/${userDetail.sosmed.instagram}`
                    )}
                    label="Instagram"
                    hideLabelOnMobile
                  />
                )}
                {userDetail.sosmed.web?.trim() && (
                  <SocialIcon
                    type="web"
                    href={sanitizeSocialUrl(
                      userDetail.sosmed.web.startsWith('http')
                        ? userDetail.sosmed.web
                        : `https://${userDetail.sosmed.web}`
                    )}
                    label="Website"
                    hideLabelOnMobile
                  />
                )}
                {userDetail.sosmed.discord?.trim() && (
                  <SocialIcon
                    type="discord"
                    label={userDetail.sosmed.discord}
                    alwaysShowLabel
                  />
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </SurfaceCard>
  )
}
