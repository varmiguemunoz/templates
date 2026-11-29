import { useQueryClient } from '@tanstack/react-query'
import { useEffect, useState } from 'react'
import { Modal } from '@/modules/core/components/Modal'
import { ButtonLink } from '@/modules/core/design-system/Button'
import { httpEvents, PAYMENT_REQUIRED_EVENT, type PaymentRequiredDetail } from '@/modules/core/lib/http'
import { useLocale, useT } from '@/modules/core/lib/i18n'
import { formatNumber } from '@/modules/core/utils/format'
import { creditsQueries } from '@/modules/credits/hooks/credits.queries'
import { creditsMessages } from '@/modules/credits/messages'

export function InsufficientCreditsModal() {
  const t = useT(creditsMessages)
  const { locale } = useLocale()
  const queryClient = useQueryClient()
  const [shortage, setShortage] = useState<PaymentRequiredDetail | null>(null)

  useEffect(() => {
    const showModal = (event: Event) => {
      const { detail } = event as CustomEvent<PaymentRequiredDetail>
      setShortage(detail)
      void queryClient.invalidateQueries({ queryKey: creditsQueries.balance().queryKey })
    }

    httpEvents.addEventListener(PAYMENT_REQUIRED_EVENT, showModal)
    return () => httpEvents.removeEventListener(PAYMENT_REQUIRED_EVENT, showModal)
  }, [queryClient])

  const close = () => setShortage(null)

  const explanation = t('notEnoughBody', {
    required: formatNumber(shortage?.required ?? 0, locale),
    balance: formatNumber(shortage?.balance ?? 0, locale),
  })

  return (
    <Modal isOpen={shortage !== null} onClose={close} title={t('notEnoughTitle')}>
      <p className="text-sm text-muted">{explanation}</p>
      <div className="mt-6 flex flex-wrap justify-end gap-3">
        <button type="button" onClick={close} autoFocus className="rounded-ui px-3 text-sm font-medium text-muted hover:text-ink">
          {t('later')}
        </button>
        <ButtonLink to="/pricing" variant="secondary" onClick={close}>
          {t('seePlans')}
        </ButtonLink>
        <ButtonLink to="/credits" onClick={close}>
          {t('seeCredits')}
        </ButtonLink>
      </div>
    </Modal>
  )
}
