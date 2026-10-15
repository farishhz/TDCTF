"use client"

import { useEffect, useState } from 'react'
import dynamic from 'next/dynamic'

const DevConfigWidget = dynamic(() => import('./DevConfigWidget'), {
  ssr: false
})

export default function DevConfig() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  // Render when in development mode or running locally
  const isDev = process.env.NODE_ENV === 'development'
  const isLocal =
    typeof window !== 'undefined' &&
    (window.location.hostname === 'localhost' ||
      window.location.hostname === '127.0.0.1' ||
      window.location.hostname.endsWith('.local'))

  if (!isDev && !isLocal) return null

  return <DevConfigWidget />
}
