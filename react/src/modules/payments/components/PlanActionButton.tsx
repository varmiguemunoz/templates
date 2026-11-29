import { Button, ButtonLink } from '@/modules/core/design-system/Button'
import { useT } from '@/modules/core/lib/i18n'
import { paymentsMessages } from '@/modules/payments/messages'
import type { Product, SubscriptionInfo } from '@/modules/payments/services/payments.service'

interface PlanActionButtonProps {
  plan: Product
  isSignedIn: boolean
  subscriptionInfo?: SubscriptionInfo
  productIdInCheckout?: string
  onChoose: (productId: string) => void
}

export function PlanActionButton({ plan, isSignedIn, subscriptionInfo, productIdInCheckout, onChoose }: PlanActionButtonProps) {
  const t = useT(paymentsMessages)

  if (!isSignedIn) {
    return (
      <ButtonLink to="/sign-up?redirect=%2Fpricing" variant="secondary" className="w-full">
        {t('signUpToSubscribe')}
      </ButtonLink>
    )
  }

  const hasActivePlan = subscriptionInfo?.hasActivePlan === true
  const isCurrentPlan = hasActivePlan && subscriptionInfo?.subscription?.productId === plan.id

  if (isCurrentPlan) {
    return (
      <Button variant="secondary" disabled className="w-full">
        {t('currentPlan')}
      </Button>
    )
  }

  if (hasActivePlan) {
    return (
      <ButtonLink to="/billing" variant="secondary" className="w-full">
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
