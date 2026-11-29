import { LuReceipt } from 'react-icons/lu'
import { StateMessage } from '@/modules/core/components/StateMessage'
import { ButtonLink } from '@/modules/core/design-system/Button'
import { useT } from '@/modules/core/lib/i18n'
import { BillingPortalButton } from '@/modules/payments/components/BillingPortalButton'
import { SubscriptionDetails } from '@/modules/payments/components/SubscriptionDetails'
import { paymentsMessages } from '@/modules/payments/messages'
import type { Product, SubscriptionInfo } from '@/modules/payments/services/payments.service'

interface SubscriptionPanelProps {
  subscriptionInfo: SubscriptionInfo
  plans: Product[]
}

export function SubscriptionPanel({ subscriptionInfo, plans }: SubscriptionPanelProps) {
  const t = useT(paymentsMessages)
  const { subscription, canManageBilling } = subscriptionInfo

  return (
    <div className="flex flex-col gap-6">
      {subscription ? (
        <SubscriptionDetails subscription={subscription} plans={plans} />
      ) : (
        <StateMessage
          icon={<LuReceipt aria-hidden className="size-5" />}
          title={t('noPlanTitle')}
          body={t('noPlanBody')}
          action={<ButtonLink to="/pricing">{t('seePlans')}</ButtonLink>}
        />
      )}

      {canManageBilling && <BillingPortalButton />}
    </div>
  )
}
