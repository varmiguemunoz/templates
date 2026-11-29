import { requireUserId } from '@/modules/auth/server/session'
import { LocalizedLink } from '@/modules/core/components/LocalizedLink'
import { Skeleton } from '@/modules/core/design-system/Skeleton'
import { Stamp } from '@/modules/core/design-system/Stamp'
import { getLocale, getT } from '@/modules/core/server/i18n'
import { formatNumber } from '@/modules/core/utils/format'
import { creditsMessages } from '@/modules/credits/messages'
import { getBalance } from '@/modules/credits/server/credits'

type StampSize = 'sm' | 'lg'

interface BalanceStampProps {
  size?: StampSize
  linksToCreditsPage?: boolean
}

export async function BalanceStamp({ size = 'sm', linksToCreditsPage = false }: BalanceStampProps) {
  const t = await getT(creditsMessages)
  const locale = await getLocale()
  const balance = await getBalance(await requireUserId())

  const balanceText = formatNumber(balance, locale)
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
    <LocalizedLink
      href="/credits"
      aria-label={t('balanceLink', { credits: balanceText })}
      className="block w-fit rounded-ui transition-transform hover:-rotate-1"
    >
      {stamp}
    </LocalizedLink>
  )
}

export function BalanceStampSkeleton({ size = 'sm' }: { size?: StampSize }) {
  return <Skeleton className={size === 'lg' ? 'h-28 w-48' : 'h-16 w-36'} />
}
