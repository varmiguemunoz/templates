'use client'

import type { ReactNode } from 'react'
import { useLocale, useT } from '@/modules/core/lib/LocaleProvider'
import { formatMoney, formatNumber, formatPricePerCredit } from '@/modules/core/utils/format'
import type { BillingInterval, Product } from '@/modules/payments/lib/types'
import { paymentsMessages } from '@/modules/payments/messages'

const PERIOD_LABEL = { month: 'perMonth', year: 'perYear', lifetime: 'once' } as const
const CREDITS_LABEL = { month: 'creditsPerMonth', year: 'creditsPerYear', lifetime: 'creditsOnce' } as const

interface PlanCardProps {
  plan: Product
  action: ReactNode
}

export function PlanCard({ plan, action }: PlanCardProps) {
  const t = useT(paymentsMessages)
  const locale = useLocale()
  const interval: BillingInterval = plan.interval ?? 'lifetime'
  const { amountInCents, currency } = plan.price

  return (
    <article className="flex flex-col gap-6 rounded-ui border border-line bg-surface p-6">
      <div>
        <h2 className="title-display text-section-title">{plan.name}</h2>
        <p className="mt-4 flex flex-wrap items-baseline gap-x-2">
          <span className="numeric text-numeral-lg">{formatMoney(amountInCents, currency, locale)}</span>
          <span className="text-sm text-muted">{t(PERIOD_LABEL[interval])}</span>
        </p>
      </div>

      <ul className="flex flex-col gap-1.5 text-sm">
        <li className="font-medium">{t(CREDITS_LABEL[interval], { credits: formatNumber(plan.credits, locale) })}</li>
        <li className="numeric text-muted">
          {t('perCredit', { price: formatPricePerCredit(amountInCents, plan.credits, currency, locale) })}
        </li>
      </ul>

      <div className="mt-auto">{action}</div>
    </article>
  )
}
