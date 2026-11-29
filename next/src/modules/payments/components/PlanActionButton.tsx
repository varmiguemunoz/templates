'use client'

import { Button, ButtonLink } from '@/modules/core/design-system/Button'
import { localePath } from '@/modules/core/lib/i18n'
import { useLocale, useT } from '@/modules/core/lib/LocaleProvider'
import type { Product, SubscriptionInfo } from '@/modules/payments/lib/types'
import { paymentsMessages } from '@/modules/payments/messages'

interface PlanActionButtonProps {
  plan: Product
  subscriptionInfo: SubscriptionInfo | null
  productIdInCheckout?: string
  onChoose: (productId: string) => void
}

export function PlanActionButton({ plan, subscriptionInfo, productIdInCheckout, onChoose }: PlanActionButtonProps) {
  const t = useT(paymentsMessages)
  const locale = useLocale()

  const isSignedOut = subscriptionInfo === null
  if (isSignedOut) {
    const backToPricing = encodeURIComponent(localePath(locale, '/pricing'))
    return (
      <ButtonLink href={`/sign-up?redirect=${backToPricing}`} variant="secondary" className="w-full">
        {t('signUpToSubscribe')}
      </ButtonLink>
    )
  }

  const { hasActivePlan } = subscriptionInfo
  const isCurrentPlan = hasActivePlan && subscriptionInfo.subscription?.productId === plan.id

  if (isCurrentPlan) {
    return (
      <Button variant="secondary" disabled className="w-full">
        {t('currentPlan')}
      </Button>
    )
  }

  if (hasActivePlan) {
    return (
      <ButtonLink href="/billing" variant="secondary" className="w-full">
        {t('manageBilling')}
      </ButtonLink>
    )
  }

  const isThisPlanInCheckout = productIdInCheckout === plan.id
  const isAnyPlanInCheckout = productIdInCheckout !== undefined
  const label = plan.interval === 'lifetime' ? t('buyOnce') : t('subscribe')

  return (
    <Button className="w-full" isLoading={isThisPlanInCheckout} disabled={isAnyPlanInCheckout} onClick={() => onChoose(plan.id)}>
      {isThisPlanInCheckout ? t('redirecting') : label}
    </Button>
  )
}
