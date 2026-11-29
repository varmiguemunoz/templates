import { infiniteQueryOptions, queryOptions } from '@tanstack/react-query'
import { creditsService } from '@/modules/credits/services/credits.service'

export const creditsQueries = {
  balance: () =>
    queryOptions({
      queryKey: ['credits', 'balance'],
      queryFn: creditsService.getBalance,
    }),

  transactions: () =>
    infiniteQueryOptions({
      queryKey: ['credits', 'transactions'],
      queryFn: ({ pageParam }) => creditsService.getTransactions(pageParam),
      initialPageParam: undefined as string | undefined,
      getNextPageParam: (lastPage) => lastPage.nextCursor ?? undefined,
    }),
}
