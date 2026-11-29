import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router'
import { Skeleton } from '@/modules/core/design-system/Skeleton'
import { Stamp } from '@/modules/core/design-system/Stamp'
import { useLocale, useT } from '@/modules/core/lib/i18n'
import { formatNumber } from '@/modules/core/utils/format'
import { creditsQueries } from '@/modules/credits/hooks/credits.queries'
import { creditsMessages } from '@/modules/credits/messages'

interface BalanceStampProps {
  size?: 'sm' | 'lg'
  linksToCreditsPage?: boolean
}

export function BalanceStamp({ size = 'sm', linksToCreditsPage = false }: BalanceStampProps) {
  const t = useT(creditsMessages)
  const { locale } = useLocale()
  const { data, isPending } = useQuery(creditsQueries.balance())

  if (isPending) {
    return <Skeleton className={size === 'lg' ? 'h-28 w-48' : 'h-16 w-36'} />
  }

  const balance = data?.balance
  const balanceText = balance === undefined ? '—' : formatNumber(balance, locale)
  const unit = balance === 1 ? t('unitOne') : t('unit')

  const stamp = (
    <Stamp value={balanceText} unit={unit} size={size}>
      {size === 'lg' && <span className="text-sm text-muted">{t('balance')}</span>}
    </Stamp>
  )

  if (!linksToCreditsPage) {
    return <div aria-live="polite">{stamp}</div>
  }

  return (
    <Link
      to="/credits"
      aria-label={t('balanceLink', { credits: balanceText })}
      className="block w-fit rounded-ui transition-transform hover:-rotate-1"
    >
      {stamp}
    </Link>
  )
}
