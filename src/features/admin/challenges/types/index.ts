import type { Attachment, Challenge as SharedChallenge, Event } from '@/shared/types'

export type Challenge = SharedChallenge & {
  has_questions?: boolean
}

export type { Attachment, Event } from '@/shared/types'

export type SolverRow = {
  solve_id: string
  username: string
  challenge_title: string
  solved_at: string
}

export type SiteInfo = {
  total_users: number
  total_admins?: number
  total_solves: number
  unique_solvers?: number
}

export type ChallengeFormData = {
  title: string
  author: string
  description: string
  category: string
  points: number | ''
  max_points: number | ''
  flag: string
  hint: string[]
  hintNotifs?: boolean[]
  difficulty: string
  attachments: Attachment[]
  is_dynamic: boolean
  is_active: boolean
  is_maintenance: boolean
  min_points: number | ''
  decay_per_solve: number | ''
  event_id: string | null
  flag_placeholder: boolean
  services: string[]
}

export type SubChallengeFormRow = {
  id?: string
  question: string
  answer: string
  order_number: number | ''
  is_sequential: boolean
}

export type AdminScope = {
  is_global_admin: boolean
  event_ids: string[]
}

export type AdminChallengeEventId = string | null | 'all'

export type AdminChallengeFilterState = {
  category: string
  difficulty: string
  search: string
  scope: 'all' | 'main' | 'private' | 'service'
  visibility: 'all' | 'active' | 'inactive' | 'maintenance'
  service: 'all' | 'services' | 'placeholder' | 'tasks' | 'geo'
  sortBy: string
}

export type ChallengePayload = {
  title: string
  description: string
  category: string
  points: number
  hint: string[] | null
  difficulty: string
  attachments: Attachment[]
  is_maintenance: boolean
  event_id: string | null
  flag: string
  is_active?: boolean
  is_dynamic?: boolean
  min_points?: number
  decay_per_solve?: number
  max_points?: number
  flag_placeholder?: boolean
  services?: string[]
}

export type BulkImportChallengeItem = {
  id?: string
  title: string
  author?: string
  description: string
  category: string
  points: number
  difficulty: string
  flag: string
  hasFlag: boolean
  attachments: Attachment[]
  is_active: boolean
  event_id: string | null
  error?: string
}
