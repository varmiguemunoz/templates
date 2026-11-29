'use client'

import { useRouter } from 'next/navigation'
import { useEffect } from 'react'

const REFRESH_EVERY_MS = 2_000
const STOP_AFTER_MS = 30_000

export function RefreshWhileStripeConfirms() {
  const router = useRouter()

  useEffect(() => {
    const refresh = setInterval(() => router.refresh(), REFRESH_EVERY_MS)
    const stopRefreshing = setTimeout(() => clearInterval(refresh), STOP_AFTER_MS)

    return () => {
      clearInterval(refresh)
      clearTimeout(stopRefreshing)
    }
  }, [router])

  return null
}
