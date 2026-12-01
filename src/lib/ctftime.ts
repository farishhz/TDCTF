export interface CtftimeStanding {
  pos: number
  team: string
  score: number
}

export interface CtftimeScoreboardResponse {
  standings: CtftimeStanding[]
}

export interface EventSummary {
  id: string
  name: string
}

export type ResolvedEventTarget =
  | { kind: 'all'; eventId: null; eventMode: 'any'; eventName: string }
  | { kind: 'main'; eventId: null; eventMode: 'main'; eventName: string }
  | { kind: 'event'; eventId: string; eventMode: 'event'; eventName: string }

export function slugifyEventName(name: string): string {
  return String(name || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

export function resolveEventFromSlug(
  events: EventSummary[],
  rawSlug: string
): ResolvedEventTarget | null {
  const slug = decodeURIComponent(String(rawSlug || '')).trim()
  if (!slug) return null

  const lower = slug.toLowerCase()
  if (lower === 'all') {
    return { kind: 'all', eventId: null, eventMode: 'any', eventName: 'All Events' }
  }
  if (lower === 'main') {
    return { kind: 'main', eventId: null, eventMode: 'main', eventName: 'Main' }
  }

  const exactId = events.find((e) => e.id === slug)
  if (exactId) {
    return { kind: 'event', eventId: exactId.id, eventMode: 'event', eventName: exactId.name }
  }

  const exactName = events.find((e) => e.name.trim().toLowerCase() === lower)
  if (exactName) {
    return { kind: 'event', eventId: exactName.id, eventMode: 'event', eventName: exactName.name }
  }

  const slugMatch = events.find((e) => slugifyEventName(e.name) === lower)
  if (slugMatch) {
    return { kind: 'event', eventId: slugMatch.id, eventMode: 'event', eventName: slugMatch.name }
  }

  return null
}

export function formatCtftimeStandings(
  rows: Array<{ name?: string | null; score?: number | null }>,
  limit = 1000
): CtftimeScoreboardResponse {
  const safeLimit = Number.isFinite(limit) ? Math.max(1, Math.min(5000, Math.floor(limit))) : 1000

  const valid = rows
    .map((row) => ({
      name: String(row.name ?? '').trim(),
      score: typeof row.score === 'number' && Number.isFinite(row.score) ? row.score : 0,
    }))
    .filter((row) => row.name.length > 0 && row.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, safeLimit)

  return {
    standings: valid.map((row, idx) => ({
      pos: idx + 1,
      team: row.name,
      score: row.score,
    })),
  }
}
