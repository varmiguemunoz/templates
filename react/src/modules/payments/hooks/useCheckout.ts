import { useMutation } from '@tanstack/react-query'
import { paymentsService } from '@/modules/payments/services/payments.service'

export function useCheckout() {
  const mutation = useMutation({
    mutationFn: paymentsService.startCheckout,
    onSuccess: ({ url }) => window.location.assign(url),
  })

  const isLeavingForStripe = mutation.isPending || mutation.isSuccess

  return {
    startCheckout: mutation.mutate,
    productIdInCheckout: isLeavingForStripe ? mutation.variables : undefined,
    hasFailed: mutation.isError,
  }
}
