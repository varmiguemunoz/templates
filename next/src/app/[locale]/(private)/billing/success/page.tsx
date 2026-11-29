import { LuCircleCheck } from 'react-icons/lu'
import { ButtonLink } from '@/modules/core/design-system/Button'
import { getT } from '@/modules/core/server/i18n'
import { RefreshWhileStripeConfirms } from '@/modules/payments/components/RefreshWhileStripeConfirms'
import { paymentsMessages } from '@/modules/payments/messages'

export default async function CheckoutSuccessPage() {
  const t = await getT(paymentsMessages)

  return (
    <section className="flex max-w-xl flex-col items-start gap-6">
      <RefreshWhileStripeConfirms />
      <span className="grid size-12 place-items-center rounded-full bg-success-soft text-success">
        <LuCircleCheck aria-hidden className="size-6" />
      </span>
      <div>
        <h1 className="title-display text-page-title">{t('successTitle')}</h1>
        <p className="mt-2 text-muted">{t('successBody')}</p>
      </div>
      <div className="flex flex-wrap gap-3">
        <ButtonLink href="/">{t('goToDashboard')}</ButtonLink>
        <ButtonLink href="/credits" variant="secondary">
          {t('viewCredits')}
        </ButtonLink>
      </div>
    </section>
  )
}
