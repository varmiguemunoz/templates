import { useSuspenseInfiniteQuery } from '@tanstack/react-query'
import { LuHistory } from 'react-icons/lu'
import { StateMessage } from '@/modules/core/components/StateMessage'
import { Button } from '@/modules/core/design-system/Button'
import { useLocale, useT } from '@/modules/core/lib/i18n'
import { cn } from '@/modules/core/utils/cn'
import { formatDateTime, formatNumber } from '@/modules/core/utils/format'
import { creditsQueries } from '@/modules/credits/hooks/credits.queries'
import { creditsMessages } from '@/modules/credits/messages'
import type { CreditTransaction } from '@/modules/credits/services/credits.service'

const cellClasses = 'px-4 py-3 text-left'

export function LedgerTable() {
  const t = useT(creditsMessages)
  const { data, hasNextPage, fetchNextPage, isFetchingNextPage } = useSuspenseInfiniteQuery(creditsQueries.transactions())
  const transactions = data.pages.flatMap((page) => page.items)

  if (transactions.length === 0) {
    return <StateMessage icon={<LuHistory aria-hidden className="size-5" />} title={t('emptyHistory')} body={t('emptyHistoryBody')} />
  }

  return (
    <div className="flex flex-col items-start gap-4">
      <div role="region" aria-label={t('history')} tabIndex={0} className="w-full overflow-x-auto rounded-ui border border-line bg-surface">
        <table className="w-full min-w-xl text-sm">
          <thead className="border-b border-line text-muted">
            <tr>
              <th scope="col" className={cn(cellClasses, 'font-medium')}>
                {t('date')}
              </th>
              <th scope="col" className={cn(cellClasses, 'font-medium')}>
                {t('concept')}
              </th>
              <th scope="col" className={cn(cellClasses, 'font-medium')}>
                {t('type')}
              </th>
              <th scope="col" className={cn(cellClasses, 'text-right font-medium')}>
                {t('amount')}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {transactions.map((transaction) => (
              <LedgerRow key={transaction.id} transaction={transaction} />
            ))}
          </tbody>
        </table>
      </div>

      {hasNextPage && (
        <Button variant="secondary" size="sm" isLoading={isFetchingNextPage} onClick={() => fetchNextPage()}>
          {t('loadMore')}
        </Button>
      )}
    </div>
  )
}

function LedgerRow({ transaction }: { transaction: CreditTransaction }) {
  const t = useT(creditsMessages)
  const { locale } = useLocale()

  const isSpent = transaction.amount < 0
  const sign = isSpent ? '−' : '+'
  const amount = formatNumber(Math.abs(transaction.amount), locale)

  return (
    <tr>
      <td className={cn(cellClasses, 'whitespace-nowrap text-muted tabular-nums')}>{formatDateTime(transaction.createdAt, locale)}</td>
      <td className={cellClasses}>{transaction.description}</td>
      <td className={cn(cellClasses, 'text-muted')}>{t(`reason_${transaction.reason}`)}</td>
      <td className={cn(cellClasses, 'text-right')}>
        <span className={cn('numeric inline-block min-w-16 px-1 text-base', isSpent ? 'cancel-mark text-ink' : 'text-success')}>
          {sign}
          {amount}
        </span>
      </td>
    </tr>
  )
}
