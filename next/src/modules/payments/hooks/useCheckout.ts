import { useState, useTransition } from 'react'
import { useLocale } from '@/modules/core/lib/LocaleProvider'
import { startCheckout } from '@/modules/payments/server/actions'

export function useCheckout() {
  const locale = useLocale()
  const [productIdInCheckout, setProductIdInCheckout] = useState<string>()
  const [hasFailed, setHasFailed] = useState(false)
  const [, startTransition] = useTransition()

  const checkout = (productId: string) => {
    setProductIdInCheckout(productId)
    setHasFailed(false)

    startTransition(async () => {
      const result = await startCheckout(productId, locale)
      if (!result?.problem) return

      setHasFailed(true)
      setProductIdInCheckout(undefined)
    })
  }

  return { startCheckout: checkout, productIdInCheckout, hasFailed }
}
