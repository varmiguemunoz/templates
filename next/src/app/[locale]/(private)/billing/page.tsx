import { Suspense } from 'react'
import { PageHeader } from '@/modules/core/components/PageHeader'
import { getT } from '@/modules/core/server/i18n'
import { SubscriptionPanel, SubscriptionPanelSkeleton } from '@/modules/payments/components/SubscriptionPanel'
import { paymentsMessages } from '@/modules/payments/messages'

export default async function BillingPage() {
  const t = await getT(paymentsMessages)

  return (
    <>
      <PageHeader title={t('billing')} description={t('billingDescription')} />
      <Suspense fallback={<SubscriptionPanelSkeleton />}>
        <SubscriptionPanel />
      </Suspense>
    </>
  )
}
