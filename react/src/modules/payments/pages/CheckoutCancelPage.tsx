import { LuCircleX } from 'react-icons/lu'
import { ButtonLink } from '@/modules/core/design-system/Button'
import { useT } from '@/modules/core/lib/i18n'
import { paymentsMessages } from '@/modules/payments/messages'

export function CheckoutCancelPage() {
  const t = useT(paymentsMessages)

  return (
    <section className="flex max-w-xl flex-col items-start gap-6">
      <span className="grid size-12 place-items-center rounded-full bg-sunken text-muted">
        <LuCircleX aria-hidden className="size-6" />
      </span>
      <div>
        <h1 className="title-display text-page-title">{t('cancelTitle')}</h1>
        <p className="mt-2 text-muted">{t('cancelBody')}</p>
      </div>
      <ButtonLink to="/pricing" variant="secondary">
        {t('backToPlans')}
      </ButtonLink>
    </section>
  )
}
