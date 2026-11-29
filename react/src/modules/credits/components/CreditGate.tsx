import { useQuery } from '@tanstack/react-query'
import type { ReactNode } from 'react'
import { LuCoins } from 'react-icons/lu'
import { ButtonLink } from '@/modules/core/design-system/Button'
import { useLocale, useT } from '@/modules/core/lib/i18n'
import { formatNumber } from '@/modules/core/utils/format'
import { creditsQueries } from '@/modules/credits/hooks/credits.queries'
import { creditsMessages } from '@/modules/credits/messages'

interface CreditGateProps {
  cost: number
  children: ReactNode
}

export function CreditGate({ cost, children }: CreditGateProps) {
  const { data } = useQuery(creditsQueries.balance())

  const balanceIsUnknown = !data
  const hasEnoughCredits = data && data.balance >= cost
  if (balanceIsUnknown || hasEnoughCredits) return children

  return <NotEnoughCreditsNotice cost={cost} balance={data.balance} />
}

function NotEnoughCreditsNotice({ cost, balance }: { cost: number; balance: number }) {
  const t = useT(creditsMessages)
  const { locale } = useLocale()
  const explanation = t('gateBody', { cost: formatNumber(cost, locale), balance: formatNumber(balance, locale) })

  return (
    <div className="flex flex-col items-start gap-3 rounded-ui bg-accent-soft p-4">
      <p className="flex items-start gap-2 text-sm">
        <LuCoins aria-hidden className="mt-0.5 size-4 shrink-0" />
        <span>
          <strong className="font-semibold">{t('notEnoughTitle')}.</strong> {explanation}
        </span>
      </p>
      <ButtonLink to="/credits" size="sm">
        {t('seeCredits')}
      </ButtonLink>
    </div>
  )
}
