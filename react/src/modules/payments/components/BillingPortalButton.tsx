import { LuExternalLink } from 'react-icons/lu'
import { Button } from '@/modules/core/design-system/Button'
import { useT } from '@/modules/core/lib/i18n'
import { CheckoutError } from '@/modules/payments/components/CheckoutError'
import { useBillingPortal } from '@/modules/payments/hooks/useBillingPortal'
import { paymentsMessages } from '@/modules/payments/messages'

export function BillingPortalButton() {
  const t = useT(paymentsMessages)
  const { openBillingPortal, isOpening, hasFailed } = useBillingPortal()

  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
      <Button variant="secondary" icon={<LuExternalLink aria-hidden />} isLoading={isOpening} onClick={openBillingPortal}>
        {isOpening ? t('redirecting') : t('manageBilling')}
      </Button>
      <p className="text-sm text-muted">{t('manageBillingHint')}</p>
      {hasFailed && <CheckoutError />}
    </div>
  )
}
