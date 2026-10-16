export type TestSolveNotificationPayload = {
  username?: string
  challenge?: string
  isFirstBlood?: boolean
  picture?: string | null
  points?: number
  teamName?: string | null
  playSound?: boolean
}

export function triggerTestSolveNotification(payload: TestSolveNotificationPayload) {
  if (typeof window === 'undefined') return
  window.dispatchEvent(
    new CustomEvent('tdctf:test-solve-toast', {
      detail: payload,
    })
  )
}
