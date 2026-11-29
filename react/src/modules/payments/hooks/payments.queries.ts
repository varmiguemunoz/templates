import { queryOptions } from '@tanstack/react-query'
import { paymentsService } from '@/modules/payments/services/payments.service'

export const paymentsQueries = {
  catalog: () =>
    queryOptions({
      queryKey: ['payments', 'catalog'],
      queryFn: paymentsService.getCatalog,
      staleTime: 5 * 60_000,
    }),

  subscription: () =>
    queryOptions({
      queryKey: ['payments', 'subscription'],
      queryFn: paymentsService.getSubscription,
    }),
}
