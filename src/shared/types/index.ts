export interface User {
  id: string
  username: string
  picture?: string
  profile_picture_url?: string | null
  score: number
  rank?: number
  is_admin?: boolean
  banned_until?: string | null
  ban_reason?: string | null
  created_at: string
  updated_at: string
}

export interface Attachment {
  name: string
  url: string
  type: 'file' | 'link'
}

export interface Event {
  id: string
  name: string
  description?: string | null
  event_mode?: 'competition' | 'practice' | null
  join_mode?: 'open' | 'request' | 'key'
  join_key?: string | null
  start_time?: string | null
  end_time?: string | null
  always_show_challenges?: boolean | null
  image_url?: string | null
  is_team_event?: boolean | null
  writeup_deadline?: string | null
  max_team_members?: number | null
  created_at?: string
  updated_at?: string
}

export interface EventJoinSettings {
  success: boolean
  event_id: string
  join_mode: 'open' | 'request' | 'key'
  has_join_key: boolean
  message?: string
}

export interface EventMembershipStatus {
  success: boolean
  event_id: string
  join_mode: 'open' | 'request' | 'key'
  is_member: boolean
  request_status: 'pending' | 'approved' | 'rejected' | null
  message?: string
}

export interface EventJoinRequestRow {
  request_id: string
  event_id: string
  user_id: string
  username: string
  status: 'pending' | 'approved' | 'rejected'
  note?: string | null
  requested_at: string
  reviewed_at?: string | null
  reviewed_by?: string | null
}

export interface EventMemberRow {
  event_id: string
  user_id: string
  username: string
  joined_at: string
  joined_by?: string | null
}

export interface Challenge {
  id: string
  event_id?: string | null
  title: string
  description: string
  category: string
  points: number
  max_points?: number
  flag: string
  hint?: string
  attachments?: Attachment[]
  difficulty: string
  is_active: boolean
  is_maintenance: boolean
  is_dynamic: boolean
  min_points: number
  decay_per_solve: number
  flag_placeholder?: boolean
  services?: string[]
  has_geo_flag?: boolean
  geo_prefix?: string
  created_at: string
  updated_at: string
}

export interface Solve {
  id: string
  user_id: string
  challenge_id: string
  is_practice?: boolean | null
  created_at: string
}

export interface ChallengeWithSolve extends Challenge {
  is_solved?: boolean
  is_practice_solved?: boolean | null
  solved_at?: string // Add this line to support solved_at in UserProfile
  total_solves?: number
  has_geo_flag?: boolean
  geo_prefix?: string
  rating_avg?: number
  rating_count?: number
}

export type GeoCoordinates = {
  lat: number
  lng: number
}

// export interface LeaderboardEntry {
//   id: string
//   username: string
//   score: number
//   rank: number
// }

export type LeaderboardEntry = {
  id: string
  username: string
  score: number
  rank: number
  picture?: string | null
  tags?: string[]
  progress: {
    date: string
    score: number
  }[]
}

export interface ChallengeRating {
  id: string
  challenge_id: string
  user_id: string
  team_id?: string | null
  rating: number
  feedback: string
  created_at: string
  updated_at: string
  username?: string
  user_picture?: string | null
  challenge_title?: string
  challenge_category?: string
  team_name?: string | null
}

export interface RatingAnalyticsSummary {
  totalRatings: number
  averageRating: number
  distribution: Record<number, number>
  topRated?: { id: string; title: string; category: string; avgRating: number; totalCount: number } | null
  lowestRated?: { id: string; title: string; category: string; avgRating: number; totalCount: number } | null
}

