import { Suspense } from 'react'
import { requireUserId } from '@/modules/auth/server/session'
import { LocalizedLink } from '@/modules/core/components/LocalizedLink'
import { Badge } from '@/modules/core/design-system/Badge'
import { Skeleton } from '@/modules/core/design-system/Skeleton'
import { getT } from '@/modules/core/server/i18n'
import { BalanceStamp, BalanceStampSkeleton } from '@/modules/credits/components/BalanceStamp'
import { dashboardMessages } from '@/modules/dashboard/messages'
import { getSubscriptionInfo } from '@/modules/payments/server/billing'
import { getCatalog } from '@/modules/payments/server/catalog'

export async function AccountSummary() {
  const t = await getT(dashboardMessages)

  return (
    <aside aria-labelledby="account-title" className="flex flex-col gap-6">
      <h2 id="account-title" className="sr-only">
        {t('account')}
      </h2>

      <div className="flex flex-col items-start gap-3">
        <Suspense fallback={<BalanceStampSkeleton size="lg" />}>
          <BalanceStamp size="lg" linksToCreditsPage />
        </Suspense>
        <LocalizedLink href="/credits" className="text-sm font-medium underline">
          {t('activity')}
        </LocalizedLink>
      </div>

      <Suspense fallback={<Skeleton className="h-11" />}>
        <PlanSummary />
      </Suspense>
    </aside>
  )
}

async function PlanSummary() {
  const t = await getT(dashboardMessages)
  const subscriptionInfo = await getSubscriptionInfo(await requireUserId())

  return (
    <div className="flex items-center justify-between gap-3 border-t border-line pt-4 text-sm">
      <span className="text-muted">{t('plan')}</span>

      {subscriptionInfo.hasActivePlan ? (
        <span className="flex items-center gap-3">
          <Badge tone="success">{await currentPlanName(subscriptionInfo.subscription?.productId)}</Badge>
          <LocalizedLink href="/billing" className="font-medium underline">
            {t('managePlan')}
          </LocalizedLink>
        </span>
      ) : (
        <span className="flex items-center gap-3">
          <Badge>{t('noPlan')}</Badge>
          <LocalizedLink href="/pricing" className="font-medium underline">
            {t('seePlans')}
          </LocalizedLink>
        </span>
      )}
    </div>
  )
}

async function currentPlanName(productId: string | undefined) {
  const catalog = await getCatalog().catch(() => null)
  return catalog?.plans.find((plan) => plan.id === productId)?.name ?? '—'
}
