import { useQuery, useSuspenseQuery } from '@tanstack/react-query'
import { Suspense } from 'react'
import { LuPackageOpen } from 'react-icons/lu'
import { Link } from 'react-router'
import { useSignedIn } from '@/modules/auth'
import { PageHeader } from '@/modules/core/components/PageHeader'
import { StateMessage } from '@/modules/core/components/StateMessage'
import { useT } from '@/modules/core/lib/i18n'
import { PlanList } from '@/modules/payments/components/PlanList'
import { PlanListSkeleton } from '@/modules/payments/components/PlanListSkeleton'
import { paymentsQueries } from '@/modules/payments/hooks/payments.queries'
import { paymentsMessages } from '@/modules/payments/messages'

export function PricingPage() {
  const t = useT(paymentsMessages)

  return (
    <>
      <PageHeader title={t('pricing')} description={t('pricingDescription')} />
      <Suspense fallback={<PlanListSkeleton />}>
        <Plans />
      </Suspense>
    </>
  )
}

function Plans() {
  const t = useT(paymentsMessages)
  const { isSignedIn } = useSignedIn()
  const { data: catalog } = useSuspenseQuery(paymentsQueries.catalog())
  const { data: subscriptionInfo } = useQuery({ ...paymentsQueries.subscription(), enabled: isSignedIn })

  if (catalog.plans.length === 0) {
    return <StateMessage icon={<LuPackageOpen aria-hidden className="size-5" />} title={t('noPlans')} body={t('noPlansBody')} />
  }

  return (
    <div className="flex flex-col gap-8">
      <PlanList plans={catalog.plans} isSignedIn={isSignedIn} subscriptionInfo={subscriptionInfo} />
      {catalog.packs.length > 0 && (
        <Link to="/credits" className="w-fit text-sm font-medium underline">
          {t('needCreditsOnly')}
        </Link>
      )}
    </div>
  )
}
