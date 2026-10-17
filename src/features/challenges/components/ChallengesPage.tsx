'use client'

import { useEffect, useState } from 'react'
import dynamic from 'next/dynamic'

import { Loader } from '@/shared/components'
import PageBackground from '@/shared/components/PageBackground'
import { getChallengeGuideSeenSetting } from '@/shared/lib'
import { useChallengesPageData } from '../hooks/useChallengesPageData'
import {
  CHALLENGE_TOUR_RESTART_EVENT,
  CHALLENGE_TOUR_VERSION,
} from '../lib/challenge-tour-steps'
import ChallengesTabPanel from './challenges-page/ChallengesTabPanel'
import EventsTabPanel from './challenges-page/EventsTabPanel'
import ChallengeDialogs from './challenges-page/ChallengeDialogs'
import ChallengeSoundtrack from './ChallengeSoundtrack'
import { useArenaTransition } from '@/shared/components/ArenaTransition'

const ChallengeWatermark = dynamic(() => import('./challenges-page/ChallengeWatermark'), {
  ssr: false,
  loading: () => null,
})

const ChallengeJoyride = dynamic(() => import('./ChallengeJoyride'), {
  ssr: false,
  loading: () => null,
})

function useIdleMount(delay = 1200) {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    if (mounted) return

    const mount = () => setMounted(true)

    if ('requestIdleCallback' in window) {
      const id = window.requestIdleCallback(mount, { timeout: delay })
      return () => window.cancelIdleCallback(id)
    }

    const id = globalThis.setTimeout(mount, delay)
    return () => globalThis.clearTimeout(id)
  }, [delay, mounted])

  return mounted
}

export default function ChallengesPage() {
  const data = useChallengesPageData()
  const { notifyPageReady } = useArenaTransition()
  const renderDeferredDecorations = useIdleMount()
  const [renderJoyride, setRenderJoyride] = useState(false)
  const renderDialogs = data.isJoinDialogOpen || !!data.selectedChallenge

  useEffect(() => {
    if (!data.loading) {
      notifyPageReady()
    }
  }, [data.loading, notifyPageReady])

  useEffect(() => {
    if (!data.user || data.currentTab !== 'challenges') return
    if (!window.matchMedia('(min-width: 1280px)').matches) return

    const shouldRenderTour = !getChallengeGuideSeenSetting(data.user.id, CHALLENGE_TOUR_VERSION)
    if (shouldRenderTour) setRenderJoyride(true)
  }, [data.currentTab, data.user])

  useEffect(() => {
    const handleTourRestart = () => {
      if (!window.matchMedia('(min-width: 1280px)').matches) return
      setRenderJoyride(true)
    }

    window.addEventListener(CHALLENGE_TOUR_RESTART_EVENT, handleTourRestart)
    return () => window.removeEventListener(CHALLENGE_TOUR_RESTART_EVENT, handleTourRestart)
  }, [])

  useEffect(() => {
    if (data.currentTab !== 'challenges') return

    const handleSearchShortcut = (event: KeyboardEvent) => {
      if (event.key !== '/') return
      if (event.ctrlKey || event.metaKey || event.altKey) return

      const target = event.target as HTMLElement | null
      const isTyping = target
        && (
          target.tagName === 'INPUT'
          || target.tagName === 'TEXTAREA'
          || target.tagName === 'SELECT'
          || target.isContentEditable
        )

      if (isTyping) return

      event.preventDefault()

      if (window.matchMedia('(min-width: 1280px)').matches) {
        document.dispatchEvent(new Event('challenge-search-open'))
        return
      }

      document.getElementById('challenge-filter-search')?.focus()
    }

    window.addEventListener('keydown', handleSearchShortcut)
    return () => window.removeEventListener('keydown', handleSearchShortcut)
  }, [data.currentTab])

  if (data.loading) return <Loader fullscreen />
  if (!data.user) return null

  return (
    <PageBackground
      className="flex flex-col relative min-h-screen bg-[#060402]"
      selectionClassName="selection:bg-amber-500/30 selection:text-amber-200"
      showOrbs={false}
      backgroundUrl="/assets/baclgroundchen.png"
      backgroundOpacity={45}
    >
      {/* Subtle atmospheric vignette — bright & clear citadel sky */}
      <div
        className="fixed inset-0 pointer-events-none z-0"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(ellipse 120% 90% at 50% 30%, transparent 45%, rgba(6,4,2,0.35) 80%, rgba(6,4,2,0.65) 100%)',
        }}
      />

      {/* Epic Full-Width Panoramic Duel (Rama draws Pinaka bow against Ravana) */}
      <div
        className="fixed left-0 right-0 bottom-0 pointer-events-none z-0 flex items-end justify-center select-none overflow-hidden [contain:paint] [transform:translateZ(0)]"
        aria-hidden="true"
        style={{
          height: 'clamp(320px, 48vw, 720px)',
        }}
      >
        {/* Ambient warm glow layer (replaces heavy drop-shadow filter) */}
        <div
          className="absolute inset-x-0 bottom-0 h-40 pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse 70% 50% at 50% 100%, rgba(255,120,40,0.18) 0%, transparent 70%)',
          }}
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/assets/intro-duel-1200-DheBpw2R.webp"
          alt=""
          className="w-full h-full object-contain md:object-cover object-bottom opacity-45 lg:opacity-55 transition-opacity duration-300"
          style={{
            WebkitMaskImage:
              'linear-gradient(180deg, transparent 0%, rgba(0,0,0,0.65) 22%, #000 100%)',
            maskImage:
              'linear-gradient(180deg, transparent 0%, rgba(0,0,0,0.65) 22%, #000 100%)',
          }}
        />
      </div>

      <main className="flex-1 flex flex-col relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-4 pb-8 lg:pt-6 lg:pb-10 [scrollbar-gutter:stable]">
          {/* {renderDeferredDecorations && <ChallengeWatermark />} */}

          {data.currentTab === 'challenges' && (
            <ChallengesTabPanel
              data={data}
            />
          )}

          {data.currentTab === 'events' && (
            <EventsTabPanel
              currentTab={data.currentTab}
              events={data.enrichedEvents}
              selectedEventId={data.eventId}
              onTabChange={data.setCurrentTab}
              onEventSelect={data.attemptEventSelect}
            />
          )}
        </div>
      </main>
      <ChallengeDialogs data={data} />
      <ChallengeSoundtrack />
      {renderDeferredDecorations && renderJoyride && <ChallengeJoyride />}
    </PageBackground>
  )
}
