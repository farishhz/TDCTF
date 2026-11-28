import crypto from 'node:crypto'

export type CronAuthResult =
  | { ok: true }
  | { ok: false; status: 401 | 503; error: string }

export function verifyCronAuthorization(
  request: Request,
  cronSecret: string | undefined = process.env.CRON_SECRET
): CronAuthResult {
  const secret = cronSecret?.trim()
  if (!secret) {
    return { ok: false, status: 503, error: 'CRON_SECRET is not configured' }
  }

  const authHeader = request.headers.get('authorization') || ''
  const expected = `Bearer ${secret}`
  const a = Buffer.from(authHeader, 'utf8')
  const b = Buffer.from(expected, 'utf8')

  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    return { ok: false, status: 401, error: 'Unauthorized' }
  }

  return { ok: true }
}
