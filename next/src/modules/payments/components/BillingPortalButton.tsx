'use client'

import { useState, useTransition } from 'react'
import { LuExternalLink } from 'react-icons/lu'
import { Button } from '@/modules/core/design-system/Button'
import { useLocale, useT } from '@/modules/core/lib/LocaleProvider'
import { CheckoutError } from '@/modules/payments/components/CheckoutError'
import { paymentsMessages } from '@/modules/payments/messages'
import { openBillingPortal } from '@/modules/payments/server/actions'

export function BillingPortalButton() {
  const t = useT(paymentsMessages)
  const locale = useLocale()
  const [isOpening, startOpening] = useTransition()
  const [hasFailed, setHasFailed] = useState(false)

  const open = () => {
    setHasFailed(false)
    startOpening(async () => {
      const result = await openBillingPortal(locale)
      if (result?.problem) setHasFailed(true)
    })
  }

  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
      <Button variant="secondary" icon={<LuExternalLink aria-hidden />} isLoading={isOpening} onClick={open}>
        {isOpening ? t('redirecting') : t('manageBilling')}
      </Button>
      <p className="text-sm text-muted">{t('manageBillingHint')}</p>
      {hasFailed && <CheckoutError />}
    </div>
  )
}
