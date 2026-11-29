import { useMutation } from '@tanstack/react-query'
import { paymentsService } from '@/modules/payments/services/payments.service'

export function useBillingPortal() {
  const mutation = useMutation({
    mutationFn: paymentsService.openBillingPortal,
    onSuccess: ({ url }) => window.location.assign(url),
  })

  return {
    openBillingPortal: () => mutation.mutate(),
    isOpening: mutation.isPending || mutation.isSuccess,
    hasFailed: mutation.isError,
  }
}
