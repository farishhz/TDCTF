export type TestSolveNotificationPayload = {
  username?: string
  challenge?: string
  isFirstBlood?: boolean
  picture?: string | null
  points?: number
  teamName?: string | null
  playSound?: boolean
}

export type TestGeneralNotificationPayload = {
  title: string
  message: string
  level: 'info' | 'info_challenges' | 'info_platform' | 'warning' | 'hint'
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

export function triggerTestGeneralNotification(payload: TestGeneralNotificationPayload) {
  if (typeof window === 'undefined') return
  window.dispatchEvent(
    new CustomEvent('tdctf:test-general-toast', {
      detail: payload,
    })
  )
}

