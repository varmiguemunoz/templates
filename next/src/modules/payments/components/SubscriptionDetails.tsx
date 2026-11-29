import type { ReactNode } from 'react'
import { LuTriangleAlert } from 'react-icons/lu'
import { Badge, type BadgeTone } from '@/modules/core/design-system/Badge'
import { getT } from '@/modules/core/server/i18n'
import { CancelNotice, RenewalText } from '@/modules/payments/components/SubscriptionDates'
import type { Product, Subscription, SubscriptionStatus } from '@/modules/payments/lib/types'
import { paymentsMessages } from '@/modules/payments/messages'

const BADGE_TONE_BY_STATUS: Record<SubscriptionStatus, BadgeTone> = {
  active: 'success',
  trialing: 'success',
  lifetime: 'success',
  past_due: 'warning',
  unpaid: 'warning',
  incomplete: 'warning',
  canceled: 'neutral',
}

interface SubscriptionDetailsProps {
  subscription: Subscription
  plans: Product[]
}

export async function SubscriptionDetails({ subscription, plans }: SubscriptionDetailsProps) {
  const t = await getT(paymentsMessages)

  const planName = plans.find((plan) => plan.id === subscription.productId)?.name ?? subscription.productId
  const periodEnd = subscription.currentPeriodEnd
  const hasPaymentProblem = subscription.status === 'past_due' || subscription.status === 'unpaid'

  return (
    <>
      <dl className="grid divide-y divide-line rounded-ui border border-line bg-surface sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        <DetailItem label={t('plan')}>
          <span className="font-semibold">{planName}</span>
        </DetailItem>
        <DetailItem label={t('status')}>
          <Badge tone={BADGE_TONE_BY_STATUS[subscription.status]}>{t(`status_${subscription.status}`)}</Badge>
        </DetailItem>
        <DetailItem label={t('renewal')}>
          <RenewalText subscription={subscription} />
        </DetailItem>
      </dl>

      {subscription.cancelAtPeriodEnd && periodEnd && <CancelNotice periodEnd={periodEnd} />}

      {hasPaymentProblem && (
        <p role="alert" className="flex items-start gap-2 rounded-ui bg-warning-soft p-4 text-sm text-warning">
          <LuTriangleAlert aria-hidden className="mt-0.5 size-4 shrink-0" />
          {t('pastDueNotice')}
        </p>
      )}
    </>
  )
}

function DetailItem({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="p-5">
      <dt className="text-sm text-muted">{label}</dt>
      <dd className="mt-1">{children}</dd>
    </div>
  )
}
