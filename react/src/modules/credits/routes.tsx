import type { RouteObject } from 'react-router'
import { queryClient } from '@/modules/core/lib/query-client'
import { creditsQueries } from '@/modules/credits/hooks/credits.queries'

export const creditsRoutes: RouteObject[] = [
  {
    path: 'credits',
    loader: () => {
      void queryClient.prefetchInfiniteQuery(creditsQueries.transactions())
      return null
    },
    lazy: async () => {
      const { CreditsPage } = await import('@/modules/credits/pages/CreditsPage')
      return { Component: CreditsPage }
    },
  },
]
