import { useState } from 'react'
import { BillingIntervalPicker } from '@/modules/payments/components/BillingIntervalPicker'
import { CheckoutError } from '@/modules/payments/components/CheckoutError'
import { PlanActionButton } from '@/modules/payments/components/PlanActionButton'
import { PlanCard } from '@/modules/payments/components/PlanCard'
import { useCheckout } from '@/modules/payments/hooks/useCheckout'
import type { BillingInterval, Product, SubscriptionInfo } from '@/modules/payments/services/payments.service'

const INTERVAL_ORDER: BillingInterval[] = ['month', 'year', 'lifetime']

interface PlanListProps {
  plans: Product[]
  isSignedIn: boolean
  subscriptionInfo?: SubscriptionInfo
}

export function PlanList({ plans, isSignedIn, subscriptionInfo }: PlanListProps) {
  const availableIntervals = INTERVAL_ORDER.filter((interval) => plans.some((plan) => plan.interval === interval))
  const [selectedInterval, setSelectedInterval] = useState(availableIntervals[0] ?? 'month')
  const { startCheckout, productIdInCheckout, hasFailed } = useCheckout()

  const plansForInterval = plans.filter((plan) => plan.interval === selectedInterval)
  const showIntervalPicker = availableIntervals.length > 1

  return (
    <div className="flex flex-col gap-6">
      {showIntervalPicker && (
        <BillingIntervalPicker intervals={availableIntervals} selected={selectedInterval} onChange={setSelectedInterval} />
      )}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {plansForInterval.map((plan) => (
          <PlanCard
            key={plan.id}
            plan={plan}
            action={
              <PlanActionButton
                plan={plan}
                isSignedIn={isSignedIn}
                subscriptionInfo={subscriptionInfo}
                productIdInCheckout={productIdInCheckout}
                onChoose={startCheckout}
              />
            }
          />
        ))}
      </div>

      {hasFailed && <CheckoutError />}
    </div>
  )
}
