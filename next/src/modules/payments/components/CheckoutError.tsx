'use client'

import { LuCircleAlert } from 'react-icons/lu'
import { useT } from '@/modules/core/lib/LocaleProvider'
import { paymentsMessages } from '@/modules/payments/messages'

export function CheckoutError() {
  const t = useT(paymentsMessages)

  return (
    <p role="alert" className="flex items-center gap-2 text-sm text-danger">
      <LuCircleAlert aria-hidden className="size-4 shrink-0" />
      {t('checkoutError')}
    </p>
  )
}
