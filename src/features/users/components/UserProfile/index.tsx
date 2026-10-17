'use client'

import React, { useMemo } from 'react'
import { AlertTriangle } from 'lucide-react'
import Loader from '@/shared/components/Loader'
import PageLoader from '@/shared/components/PageLoader'
import PageBackground from '@/shared/components/PageBackground'
import { useUserProfile } from '../../hooks/useUserProfile'
import { UserProfileProps } from '../../types'
import { getUserBadges } from '../../lib/badge-utils'
import { normalizeChallengeCategory } from '../../lib/challenge-category'

import ProfileTabs from './ProfileTabs'
import ProfileHeader from './ProfileHeader'
import StatsGrid from './StatsGrid'
import EventAccessSection from './EventAccessSection'
import ProgressSection from './ProgressSection'
import SolvedChallenges from './SolvedChallenges'
import ProfileChallengesModal from './ProfileChallengesModal'
import UserStatsPlotly from './UserStats'
import EditProfileModal from './EditProfileModal'
import { UserEmptyState } from '../ui/UserEmptyState'

export default function UserProfile({
  userId,
  loading,
  error,
  onBack,
  isCurrentUser = false,
}: UserProfileProps) {
  const {
    userDetail,
    setUserDetail,
    flagStats,
    loadingDetail,
    initialLoading,
    activeTab,
    setActiveTab,
    profileEvents,
    eventAccess,
    effectiveSelectedEvent,
    setSelectedEvent,
    showMainOption,
    solvedChallenges,
    firstBloodIds,
    categoryTotals,
    difficultyTotals,
    teamInfo,
    authInfo,
    showAllModal,
    setShowAllModal,
    showUnsolvedModal,
    setShowUnsolvedModal,
    unsolvedChallenges,
    loadingUnsolved,
    handleShowUnsolved,
    refreshUserDetail,
  } = useUserProfile(userId, isCurrentUser)

  const hasError = error || !userDetail
  const avatarSrc = userDetail?.profile_picture_url || userDetail?.picture || null

  const completedCategoryCount = useMemo(() => {
    return categoryTotals.reduce((count, { category, total_challenges }) => {
      if (!total_challenges) return count
      const categoryKey = normalizeChallengeCategory(category)
      const solvedInCategory = solvedChallenges.filter(c => normalizeChallengeCategory(c.category) === categoryKey).length
      return solvedInCategory >= total_challenges ? count + 1 : count
    }, 0)
  }, [categoryTotals, solvedChallenges])

  const badges = useMemo(() => {
    return (userDetail && (solvedChallenges.length > 0 || firstBloodIds.length > 0 || (userDetail.rank && userDetail.rank > 0)))
      ? getUserBadges(userDetail.rank, firstBloodIds.length, solvedChallenges.length, completedCategoryCount)
      : []
  }, [userDetail, solvedChallenges, firstBloodIds, completedCategoryCount])

  if (initialLoading) {
    return (
      <PageBackground
        className="flex justify-center items-center overflow-hidden"
        selectionClassName="selection:bg-[#ffd282]/30 text-white"
      >
        <Loader color="text-[#ffd282]" />
      </PageBackground>
    )
  }

  if (hasError) {
    return (
      <PageBackground
        className="relative overflow-hidden"
        selectionClassName="selection:bg-[#ffd282]/30 text-white"
      >
        <main className="relative z-10 mx-auto flex min-h-[calc(100vh-3.5rem)] w-full max-w-5xl items-center justify-center px-4 py-10 sm:px-6">
          <UserEmptyState
            icon={AlertTriangle}
            title={error || 'Ksatria tidak ditemukan'}
            description={isCurrentUser ? 'Gagal memuat profilmu.' : 'Pengguna tidak ditemukan.'}
            action={onBack ? (
              <button
                type="button"
                onClick={onBack}
                className="rounded-full border border-[#d8a856]/30 bg-[#ffd282]/10 px-5 py-2 text-sm font-semibold font-cinzel text-[#ffd282] transition hover:bg-[#ffd282]/20"
              >
                Kembali
              </button>
            ) : null}
            className="w-full max-w-md"
          />
        </main>
      </PageBackground>
    )
  }

  return (
    <PageBackground
      className="relative overflow-hidden"
      selectionClassName="selection:bg-[#ffd282]/30 text-white"
    >
      <main className="relative z-10 mx-auto w-full max-w-5xl space-y-4 px-4 py-4 sm:px-6 sm:py-6 lg:px-8">
        {loading || loadingDetail ? <PageLoader /> : null}

        {userDetail && (
          <>
            <ProfileTabs
              activeTab={activeTab}
              setActiveTab={setActiveTab}
              onBack={onBack}
              editAction={
                isCurrentUser && userDetail ? (
                  <EditProfileModal
                    userId={userDetail.id}
                    currentUsername={userDetail.username}
                    currentBio={userDetail.bio || ''}
                    currentProfilePictureUrl={userDetail.profile_picture_url || ''}
                    currentSosmed={userDetail.sosmed || {}}
                    onUsernameChange={username => setUserDetail({ ...userDetail, username })}
                    onProfileChange={({ username, bio, sosmed, profile_picture_url }) => {
                      const nextProfileUrl = profile_picture_url ?? userDetail.profile_picture_url ?? null
                      const isGooglePicture = !!userDetail.picture && userDetail.picture !== userDetail.profile_picture_url
                      const nextPicture = isGooglePicture ? userDetail.picture : (nextProfileUrl || null)
                      setUserDetail({
                        ...userDetail,
                        username,
                        bio,
                        sosmed,
                        profile_picture_url: nextProfileUrl,
                        picture: nextPicture,
                      })
                    }}
                    onSaved={refreshUserDetail}
                    authInfo={authInfo}
                  />
                ) : null
              }
            />

            <ProfileHeader
              userDetail={userDetail}
              avatarSrc={avatarSrc}
              badges={badges}
              effectiveSelectedEvent={effectiveSelectedEvent}
              setSelectedEvent={setSelectedEvent}
              profileEvents={profileEvents}
              showMainOption={showMainOption}
              isCurrentUser={isCurrentUser}
              authInfo={authInfo}
              refreshUserDetail={refreshUserDetail}
              onUpdateUserDetail={setUserDetail}
            />

            <StatsGrid
              userDetail={userDetail}
              solvedChallengesCount={solvedChallenges.length}
              firstBloodCount={firstBloodIds.length}
              teamInfo={teamInfo}
            />
          </>
        )}

        {activeTab === 'profile' ? (
          <div key="profile-content" className="space-y-5">
            <ProgressSection
              categoryTotals={categoryTotals}
              difficultyTotals={difficultyTotals}
              solvedChallenges={solvedChallenges}
            />

            <SolvedChallenges
              solvedChallenges={solvedChallenges}
              firstBloodIds={firstBloodIds}
              showAllModal={showAllModal}
              setShowAllModal={setShowAllModal}
              onShowUnsolved={handleShowUnsolved}
            />

            <EventAccessSection eventAccess={eventAccess} />
          </div>
        ) : (
          <div key="stats-content">
            <UserStatsPlotly
              solvedChallenges={solvedChallenges}
              firstBloodIds={firstBloodIds}
              flagStats={flagStats}
              categoryTotals={categoryTotals}
            />
          </div>
        )}

        <ProfileChallengesModal
          open={showUnsolvedModal}
          onOpenChange={setShowUnsolvedModal}
          mode="unsolved"
          loading={loadingUnsolved}
          challenges={unsolvedChallenges}
          onSwitchMode={() => {
            setShowUnsolvedModal(false)
            setShowAllModal(true)
          }}
        />
      </main>
    </PageBackground>
  )
}
