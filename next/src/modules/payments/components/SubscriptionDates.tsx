'use client'

import { useLocale, useT } from '@/modules/core/lib/LocaleProvider'
import { formatLongDate } from '@/modules/core/utils/format'
import type { Subscription } from '@/modules/payments/lib/types'
import { paymentsMessages } from '@/modules/payments/messages'

export function RenewalText({ subscription }: { subscription: Subscription }) {
  const t = useT(paymentsMessages)
  const locale = useLocale()
  const periodEnd = subscription.currentPeriodEnd

  if (subscription.status === 'lifetime' || !periodEnd) {
    return <span className="font-medium">{t('noRenewal')}</span>
  }

  const date = formatLongDate(periodEnd, locale)
  return (
    <span className="font-medium" suppressHydrationWarning>
      {subscription.cancelAtPeriodEnd ? t('ends', { date }) : t('renews', { date })}
    </span>
  )
}

export function CancelNotice({ periodEnd }: { periodEnd: string }) {
  const t = useT(paymentsMessages)
  const locale = useLocale()

  return (
    <p className="text-sm text-muted" suppressHydrationWarning>
      {t('cancelNotice', { date: formatLongDate(periodEnd, locale) })}
    </p>
  )
}
