import type { RouteObject } from 'react-router'
import { queryClient } from '@/modules/core/lib/query-client'
import { paymentsQueries } from '@/modules/payments/hooks/payments.queries'

export const paymentsPublicRoutes: RouteObject[] = [
  {
    path: 'pricing',
    loader: () => {
      void queryClient.prefetchQuery(paymentsQueries.catalog())
      return null
    },
    lazy: async () => {
      const { PricingPage } = await import('@/modules/payments/pages/PricingPage')
      return { Component: PricingPage }
    },
  },
]

export const paymentsPrivateRoutes: RouteObject[] = [
  {
    path: 'billing',
    loader: () => {
      void queryClient.prefetchQuery(paymentsQueries.subscription())
      void queryClient.prefetchQuery(paymentsQueries.catalog())
      return null
    },
    lazy: async () => {
      const { BillingPage } = await import('@/modules/payments/pages/BillingPage')
      return { Component: BillingPage }
    },
  },
  {
    path: 'billing/success',
    lazy: async () => {
      const { CheckoutSuccessPage } = await import('@/modules/payments/pages/CheckoutSuccessPage')
      return { Component: CheckoutSuccessPage }
    },
  },
  {
    path: 'billing/cancel',
    lazy: async () => {
      const { CheckoutCancelPage } = await import('@/modules/payments/pages/CheckoutCancelPage')
      return { Component: CheckoutCancelPage }
    },
  },
]
