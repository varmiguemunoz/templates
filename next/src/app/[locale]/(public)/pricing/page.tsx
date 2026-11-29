import { Suspense } from 'react'
import { PageHeader } from '@/modules/core/components/PageHeader'
import { getT } from '@/modules/core/server/i18n'
import { Plans } from '@/modules/payments/components/Plans'
import { PlanListSkeleton } from '@/modules/payments/components/PlanListSkeleton'
import { paymentsMessages } from '@/modules/payments/messages'

export default async function PricingPage() {
  const t = await getT(paymentsMessages)

  return (
    <>
      <PageHeader title={t('pricing')} description={t('pricingDescription')} />
      <Suspense fallback={<PlanListSkeleton />}>
        <Plans />
      </Suspense>
    </>
  )
}
