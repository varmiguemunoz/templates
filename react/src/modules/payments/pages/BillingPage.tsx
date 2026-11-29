import { useSuspenseQuery } from '@tanstack/react-query'
import { Suspense } from 'react'
import { PageHeader } from '@/modules/core/components/PageHeader'
import { Skeleton } from '@/modules/core/design-system/Skeleton'
import { useT } from '@/modules/core/lib/i18n'
import { SubscriptionPanel } from '@/modules/payments/components/SubscriptionPanel'
import { paymentsQueries } from '@/modules/payments/hooks/payments.queries'
import { paymentsMessages } from '@/modules/payments/messages'

export function BillingPage() {
  const t = useT(paymentsMessages)

  return (
    <>
      <PageHeader title={t('billing')} description={t('billingDescription')} />
      <Suspense fallback={<BillingSkeleton />}>
        <Billing />
      </Suspense>
    </>
  )
}

function Billing() {
  const { data: subscriptionInfo } = useSuspenseQuery(paymentsQueries.subscription())
  const { data: catalog } = useSuspenseQuery(paymentsQueries.catalog())

  return <SubscriptionPanel subscriptionInfo={subscriptionInfo} plans={catalog.plans} />
}

function BillingSkeleton() {
  return (
    <div className="flex flex-col gap-6" aria-hidden>
      <div className="grid rounded-ui border border-line bg-surface sm:grid-cols-3">
        <DetailSkeleton />
        <DetailSkeleton />
        <DetailSkeleton />
      </div>
      <Skeleton className="h-10 w-52" />
    </div>
  )
}

function DetailSkeleton() {
  return (
    <div className="flex flex-col gap-2 p-5">
      <Skeleton className="h-4 w-16" />
      <Skeleton className="h-5 w-28" />
    </div>
  )
}
