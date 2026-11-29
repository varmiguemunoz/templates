import { useMutation, useQueryClient } from '@tanstack/react-query'
import { isAxiosError } from 'axios'
import { creditsQueries } from '@/modules/credits'
import { demoService } from '@/modules/dashboard/services/demo.service'

export function useRunDemoAction() {
  const queryClient = useQueryClient()

  const mutation = useMutation({
    mutationFn: demoService.runAction,
    onSuccess: (result) => {
      queryClient.setQueryData(creditsQueries.balance().queryKey, { balance: result.balance })
      void queryClient.invalidateQueries({ queryKey: creditsQueries.transactions().queryKey })
    },
  })

  const failedForLackOfCredits = isAxiosError(mutation.error) && mutation.error.response?.status === 402

  return {
    run: () => mutation.mutate(),
    isRunning: mutation.isPending,
    newBalance: mutation.data?.balance,
    hasFailed: mutation.isError && !failedForLackOfCredits,
  }
}
