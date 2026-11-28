/**
 * In-memory rate limiter untuk Next.js API routes.
 *
 * CATATAN ARSITEKTUR (Vercel Serverless):
 * Karena Next.js di Vercel menggunakan serverless functions yang stateless,
 * Map in-memory ini TIDAK dibagi antar instance/cold start.
 * Efektif untuk single-instance (dev/self-hosted) dan burst protection per-instance.
 * Untuk rate limiting terdistribusi di production multi-instance,
 * disarankan migrasi ke Upstash Redis (@upstash/ratelimit) pada fase berikutnya.
 */

type RateLimitEntry = {
  count: number
  resetAt: number
}

const MAX_STORE_SIZE = 10_000
const store = new Map<string, RateLimitEntry>()

function pruneExpired(now: number) {
  if (store.size < MAX_STORE_SIZE) return

  store.forEach((v, k) => {
    if (now >= v.resetAt) {
      store.delete(k)
    }
  })

  if (store.size >= MAX_STORE_SIZE) {
    const oldestKey = store.keys().next().value
    if (oldestKey !== undefined) {
      store.delete(oldestKey)
    }
  }
}

/**
 * Periksa apakah IP/key sudah melebihi batas request.
 * @param key      Identifier unik (biasanya IP address atau user ID)
 * @param limit    Jumlah request maksimum per window
 * @param windowMs Durasi window dalam milidetik
 * @returns true jika DIIZINKAN, false jika sudah melebihi batas
 */
export function checkRateLimit(
  key: string,
  limit: number,
  windowMs: number
): boolean {
  const now = Date.now()
  const entry = store.get(key)

  if (!entry || now >= entry.resetAt) {
    pruneExpired(now)
    store.set(key, { count: 1, resetAt: now + windowMs })
    return true
  }

  if (entry.count >= limit) {
    return false
  }

  entry.count++
  return true
}

/**
 * Ambil IP dari request header (Vercel / reverse proxy aware).
 * Memprioritaskan header yang diset oleh edge/reverse proxy (`x-vercel-forwarded-for`, `x-real-ip`)
 * sebelum `x-forwarded-for`.
 */
export function getClientIp(request: Request): string {
  const vercelForwarded = request.headers.get('x-vercel-forwarded-for')
  if (vercelForwarded) {
    return vercelForwarded.split(',')[0].trim()
  }

  const realIp = request.headers.get('x-real-ip')
  if (realIp) {
    return realIp.trim()
  }

  const forwarded = request.headers.get('x-forwarded-for')
  if (forwarded) {
    return forwarded.split(',')[0].trim()
  }

  return 'unknown'
}
