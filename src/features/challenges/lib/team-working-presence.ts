export interface TeamWorkingMember {
  user_id: string
  username: string
  picture?: string | null
  updated_at?: string
}

export interface RawPresencePayload {
  user_id?: string
  username?: string
  picture?: string | null
  challenge_ids?: string[]
  updated_at?: string
}

export function aggregateWorkingPresenceState(
  presenceState: Record<string, RawPresencePayload[]>
): Record<string, TeamWorkingMember[]> {
  const byChallenge: Record<string, Map<string, TeamWorkingMember>> = {}

  for (const [presenceKey, metas] of Object.entries(presenceState || {})) {
    if (!Array.isArray(metas)) continue

    for (const meta of metas) {
      if (!meta || !Array.isArray(meta.challenge_ids)) continue
      const userId = String(meta.user_id || presenceKey || '').trim()
      const username = String(meta.username || '').trim()
      if (!userId || !username) continue

      for (const rawChallengeId of meta.challenge_ids) {
        const challengeId = String(rawChallengeId || '').trim()
        if (!challengeId) continue

        if (!byChallenge[challengeId]) {
          byChallenge[challengeId] = new Map()
        }

        byChallenge[challengeId].set(userId, {
          user_id: userId,
          username,
          picture: meta.picture ?? null,
          updated_at: meta.updated_at,
        })
      }
    }
  }

  const result: Record<string, TeamWorkingMember[]> = {}
  for (const [challengeId, membersMap] of Object.entries(byChallenge)) {
    result[challengeId] = Array.from(membersMap.values()).sort((a, b) =>
      a.username.localeCompare(b.username)
    )
  }
  return result
}
