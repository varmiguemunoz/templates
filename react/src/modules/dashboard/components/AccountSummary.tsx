import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router'
import { Badge } from '@/modules/core/design-system/Badge'
import { useT } from '@/modules/core/lib/i18n'
import { BalanceStamp } from '@/modules/credits'
import { dashboardMessages } from '@/modules/dashboard/messages'
import { paymentsQueries } from '@/modules/payments'

export function AccountSummary() {
  const t = useT(dashboardMessages)

  return (
    <aside aria-labelledby="account-title" className="flex flex-col gap-6">
      <h2 id="account-title" className="sr-only">
        {t('account')}
      </h2>

      <div className="flex flex-col items-start gap-3">
        <BalanceStamp size="lg" linksToCreditsPage />
        <Link to="/credits" className="text-sm font-medium underline">
          {t('activity')}
        </Link>
      </div>

      <PlanSummary />
    </aside>
  )
}

function PlanSummary() {
  const t = useT(dashboardMessages)
  const { data: subscriptionInfo } = useQuery(paymentsQueries.subscription())
  const { data: catalog } = useQuery(paymentsQueries.catalog())

  if (!subscriptionInfo) return null

  const currentPlan = catalog?.plans.find((plan) => plan.id === subscriptionInfo.subscription?.productId)

  return (
    <div className="flex items-center justify-between gap-3 border-t border-line pt-4 text-sm">
      <span className="text-muted">{t('plan')}</span>

      {subscriptionInfo.hasActivePlan ? (
        <span className="flex items-center gap-3">
          <Badge tone="success">{currentPlan?.name ?? '—'}</Badge>
          <Link to="/billing" className="font-medium underline">
            {t('managePlan')}
          </Link>
        </span>
      ) : (
        <span className="flex items-center gap-3">
          <Badge>{t('noPlan')}</Badge>
          <Link to="/pricing" className="font-medium underline">
            {t('seePlans')}
          </Link>
        </span>
      )}
    </div>
  )
}
