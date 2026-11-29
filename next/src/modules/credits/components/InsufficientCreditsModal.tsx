'use client'

import { Modal } from '@/modules/core/components/Modal'
import { ButtonLink } from '@/modules/core/design-system/Button'
import { useLocale, useT } from '@/modules/core/lib/LocaleProvider'
import { formatNumber } from '@/modules/core/utils/format'
import { creditsMessages } from '@/modules/credits/messages'

export interface CreditShortage {
  required: number
  balance: number
}

interface InsufficientCreditsModalProps {
  shortage: CreditShortage | null
  onClose: () => void
}

export function InsufficientCreditsModal({ shortage, onClose }: InsufficientCreditsModalProps) {
  const t = useT(creditsMessages)
  const locale = useLocale()

  const explanation = t('notEnoughBody', {
    required: formatNumber(shortage?.required ?? 0, locale),
    balance: formatNumber(shortage?.balance ?? 0, locale),
  })

  return (
    <Modal isOpen={shortage !== null} onClose={onClose} title={t('notEnoughTitle')}>
      <p className="text-sm text-muted">{explanation}</p>
      <div className="mt-6 flex flex-wrap justify-end gap-3">
        <button type="button" onClick={onClose} autoFocus className="rounded-ui px-3 text-sm font-medium text-muted hover:text-ink">
          {t('later')}
        </button>
        <ButtonLink href="/pricing" variant="secondary">
          {t('seePlans')}
        </ButtonLink>
        <ButtonLink href="/credits">{t('seeCredits')}</ButtonLink>
      </div>
    </Modal>
  )
}
