import { LuCircleX } from 'react-icons/lu'
import { ButtonLink } from '@/modules/core/design-system/Button'
import { getT } from '@/modules/core/server/i18n'
import { paymentsMessages } from '@/modules/payments/messages'

export default async function CheckoutCancelPage() {
  const t = await getT(paymentsMessages)

  return (
    <section className="flex max-w-xl flex-col items-start gap-6">
      <span className="grid size-12 place-items-center rounded-full bg-sunken text-muted">
        <LuCircleX aria-hidden className="size-6" />
      </span>
      <div>
        <h1 className="title-display text-page-title">{t('cancelTitle')}</h1>
        <p className="mt-2 text-muted">{t('cancelBody')}</p>
      </div>
      <ButtonLink href="/pricing" variant="secondary">
        {t('backToPlans')}
      </ButtonLink>
    </section>
  )
}
