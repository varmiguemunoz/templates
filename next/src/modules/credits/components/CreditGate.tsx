import type { ReactNode } from 'react'
import { LuCoins } from 'react-icons/lu'
import { ButtonLink } from '@/modules/core/design-system/Button'
import { getLocale, getT } from '@/modules/core/server/i18n'
import { formatNumber } from '@/modules/core/utils/format'
import { creditsMessages } from '@/modules/credits/messages'

interface CreditGateProps {
  cost: number
  balance: number
  children: ReactNode
}

export async function CreditGate({ cost, balance, children }: CreditGateProps) {
  if (balance >= cost) return children

  const t = await getT(creditsMessages)
  const locale = await getLocale()
  const explanation = t('gateBody', { cost: formatNumber(cost, locale), balance: formatNumber(balance, locale) })

  return (
    <div className="flex flex-col items-start gap-3 rounded-ui bg-accent-soft p-4">
      <p className="flex items-start gap-2 text-sm">
        <LuCoins aria-hidden className="mt-0.5 size-4 shrink-0 text-ink" />
        <span>
          <strong className="font-semibold">{t('notEnoughTitle')}.</strong> {explanation}
        </span>
      </p>
      <ButtonLink href="/credits" size="sm">
        {t('seeCredits')}
      </ButtonLink>
    </div>
  )
}
