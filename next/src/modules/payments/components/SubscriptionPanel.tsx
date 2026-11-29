import { LuReceipt } from 'react-icons/lu'
import { requireUserId } from '@/modules/auth/server/session'
import { StateMessage } from '@/modules/core/components/StateMessage'
import { ButtonLink } from '@/modules/core/design-system/Button'
import { Skeleton } from '@/modules/core/design-system/Skeleton'
import { getT } from '@/modules/core/server/i18n'
import { BillingPortalButton } from '@/modules/payments/components/BillingPortalButton'
import { SubscriptionDetails } from '@/modules/payments/components/SubscriptionDetails'
import { paymentsMessages } from '@/modules/payments/messages'
import { getSubscriptionInfo } from '@/modules/payments/server/billing'
import { getCatalog } from '@/modules/payments/server/catalog'

export async function SubscriptionPanel() {
  const t = await getT(paymentsMessages)
  const userId = await requireUserId()
  const [{ subscription, canManageBilling }, catalog] = await Promise.all([getSubscriptionInfo(userId), getCatalog()])

  return (
    <div className="flex flex-col gap-6">
      {subscription ? (
        <SubscriptionDetails subscription={subscription} plans={catalog.plans} />
      ) : (
        <StateMessage
          icon={<LuReceipt aria-hidden className="size-5" />}
          title={t('noPlanTitle')}
          body={t('noPlanBody')}
          action={<ButtonLink href="/pricing">{t('seePlans')}</ButtonLink>}
        />
      )}

      {canManageBilling && <BillingPortalButton />}
    </div>
  )
}

export function SubscriptionPanelSkeleton() {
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
