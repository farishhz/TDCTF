import test from 'node:test'
import assert from 'node:assert/strict'

import {
  slugifyEventName,
  resolveEventFromSlug,
  formatCtftimeStandings,
} from '../src/lib/ctftime.ts'
import {
  aggregateWorkingPresenceState,
} from '../src/features/challenges/lib/team-working-presence.ts'

test('slugifyEventName normalizes event titles into URL slugs', () => {
  assert.equal(slugifyEventName('TDCTF 2026 Quals!'), 'tdctf-2026-quals')
  assert.equal(slugifyEventName('  Pinaka Final  '), 'pinaka-final')
  assert.equal(slugifyEventName(''), '')
})

test('resolveEventFromSlug resolves all, main, UUID, exact name, and slugified name', () => {
  const events = [
    { id: '11111111-1111-1111-1111-111111111111', name: 'TDCTF 2026 Quals' },
    { id: '22222222-2222-2222-2222-222222222222', name: 'Mini Warmup' },
  ]

  assert.deepEqual(resolveEventFromSlug(events, 'all'), {
    kind: 'all',
    eventId: null,
    eventMode: 'any',
    eventName: 'All Events',
  })
  assert.deepEqual(resolveEventFromSlug(events, 'main'), {
    kind: 'main',
    eventId: null,
    eventMode: 'main',
    eventName: 'Main',
  })
  assert.equal(
    resolveEventFromSlug(events, '11111111-1111-1111-1111-111111111111')?.eventId,
    '11111111-1111-1111-1111-111111111111'
  )
  assert.equal(resolveEventFromSlug(events, 'tdctf-2026-quals')?.eventId, '11111111-1111-1111-1111-111111111111')
  assert.equal(resolveEventFromSlug(events, 'Mini Warmup')?.eventId, '22222222-2222-2222-2222-222222222222')
  assert.equal(resolveEventFromSlug(events, 'non-existent'), null)
})

test('formatCtftimeStandings filters zero scores, sorts descending, and assigns 1-based pos', () => {
  const result = formatCtftimeStandings([
    { name: 'ZeroTeam', score: 0 },
    { name: 'Alpha', score: 500 },
    { name: 'Beta', score: 1200 },
    { name: '', score: 900 },
    { name: 'Gamma', score: 800 },
  ])

  assert.deepEqual(result, {
    standings: [
      { pos: 1, team: 'Beta', score: 1200 },
      { pos: 2, team: 'Gamma', score: 800 },
      { pos: 3, team: 'Alpha', score: 500 },
    ],
  })
})

test('aggregateWorkingPresenceState groups teammates by challenge_id and deduplicates', () => {
  const aggregated = aggregateWorkingPresenceState({
    u1: [
      { user_id: 'u1', username: 'alice', challenge_ids: ['c1', 'c2'] },
    ],
    u2: [
      { user_id: 'u2', username: 'bob', challenge_ids: ['c1'] },
      { user_id: 'u2', username: 'bob', challenge_ids: ['c1', 'c3'] },
    ],
    u3: [
      { user_id: 'u3', username: '', challenge_ids: ['c1'] },
    ],
  })

  assert.equal(aggregated.c1.length, 2)
  assert.deepEqual(aggregated.c1.map((m) => m.username), ['alice', 'bob'])
  assert.deepEqual(aggregated.c2.map((m) => m.username), ['alice'])
  assert.deepEqual(aggregated.c3.map((m) => m.username), ['bob'])
})
