import { useQueryClient } from '@tanstack/react-query'
import { useEffect } from 'react'

const REFRESH_EVERY_MS = 2_000
const STOP_AFTER_MS = 30_000

export function useRefreshWhileStripeConfirms() {
  const queryClient = useQueryClient()

  useEffect(() => {
    const refresh = setInterval(() => queryClient.invalidateQueries(), REFRESH_EVERY_MS)
    const stopRefreshing = setTimeout(() => clearInterval(refresh), STOP_AFTER_MS)

    return () => {
      clearInterval(refresh)
      clearTimeout(stopRefreshing)
    }
  }, [queryClient])
}
