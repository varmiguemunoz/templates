import { LuCircleCheck } from 'react-icons/lu'
import { ButtonLink } from '@/modules/core/design-system/Button'
import { useT } from '@/modules/core/lib/i18n'
import { useRefreshWhileStripeConfirms } from '@/modules/payments/hooks/useRefreshWhileStripeConfirms'
import { paymentsMessages } from '@/modules/payments/messages'

export function CheckoutSuccessPage() {
  const t = useT(paymentsMessages)
  useRefreshWhileStripeConfirms()

  return (
    <section className="flex max-w-xl flex-col items-start gap-6">
      <span className="grid size-12 place-items-center rounded-full bg-success-soft text-success">
        <LuCircleCheck aria-hidden className="size-6" />
      </span>
      <div>
        <h1 className="title-display text-page-title">{t('successTitle')}</h1>
        <p className="mt-2 text-muted">{t('successBody')}</p>
      </div>
      <div className="flex flex-wrap gap-3">
        <ButtonLink to="/">{t('goToDashboard')}</ButtonLink>
        <ButtonLink to="/credits" variant="secondary">
          {t('viewCredits')}
        </ButtonLink>
      </div>
    </section>
  )
}
