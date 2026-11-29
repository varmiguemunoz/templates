import { auth } from '@clerk/nextjs/server'
import { LuPackageOpen } from 'react-icons/lu'
import { LocalizedLink } from '@/modules/core/components/LocalizedLink'
import { StateMessage } from '@/modules/core/components/StateMessage'
import { getT } from '@/modules/core/server/i18n'
import { PlanList } from '@/modules/payments/components/PlanList'
import { paymentsMessages } from '@/modules/payments/messages'
import { getSubscriptionInfo } from '@/modules/payments/server/billing'
import { getCatalog } from '@/modules/payments/server/catalog'

export async function Plans() {
  const t = await getT(paymentsMessages)
  const { userId } = await auth()
  const [catalog, subscriptionInfo] = await Promise.all([getCatalog(), userId ? getSubscriptionInfo(userId) : null])

  if (catalog.plans.length === 0) {
    return <StateMessage icon={<LuPackageOpen aria-hidden className="size-5" />} title={t('noPlans')} body={t('noPlansBody')} />
  }

  return (
    <div className="flex flex-col gap-8">
      <PlanList plans={catalog.plans} subscriptionInfo={subscriptionInfo} />
      {catalog.packs.length > 0 && (
        <LocalizedLink href="/credits" className="w-fit text-sm font-medium underline">
          {t('needCreditsOnly')}
        </LocalizedLink>
      )}
    </div>
  )
}
