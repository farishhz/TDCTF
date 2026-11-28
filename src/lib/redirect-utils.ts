/**
 * Safe redirect utility — mencegah open redirect ke domain eksternal.
 * Hanya izinkan path relatif yang dimulai dengan "/" (bukan "//" atau "\").
 */
export function getSafeRedirectPath(
  redirectTo: string | null | undefined,
  fallback = '/challenges'
): string {
  if (!redirectTo || typeof redirectTo !== 'string') return fallback

  const trimmed = redirectTo.trim()
  if (!trimmed || trimmed.startsWith('//') || trimmed.includes('\\')) {
    return fallback
  }

  // Tolak karakter kontrol / newline
  if (/[\u0000-\u001F\u007F]/.test(trimmed)) {
    return fallback
  }

  const baseOrigin =
    typeof window !== 'undefined' ? window.location.origin : 'http://localhost'

  try {
    const parsed = new URL(trimmed, baseOrigin)
    if (parsed.origin !== baseOrigin) {
      return fallback
    }

    const safePath = parsed.pathname + parsed.search + parsed.hash
    if (!safePath.startsWith('/') || safePath.startsWith('//')) {
      return fallback
    }

    return safePath
  } catch {
    return fallback
  }
}
