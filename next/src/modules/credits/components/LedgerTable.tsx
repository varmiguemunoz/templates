'use client'

import { useState, useTransition } from 'react'
import { LocalDate } from '@/modules/core/components/LocalDate'
import { Button } from '@/modules/core/design-system/Button'
import { useLocale, useT } from '@/modules/core/lib/LocaleProvider'
import { cn } from '@/modules/core/utils/cn'
import { formatNumber } from '@/modules/core/utils/format'
import { creditsMessages } from '@/modules/credits/messages'
import { loadMoreTransactions } from '@/modules/credits/server/actions'
import type { CreditPage, CreditTransaction } from '@/modules/credits/server/credit-ledger'

const cellClasses = 'px-4 py-3 text-left'

export function LedgerTable({ firstPage }: { firstPage: CreditPage }) {
  const t = useT(creditsMessages)
  const [transactions, setTransactions] = useState(firstPage.items)
  const [nextCursor, setNextCursor] = useState(firstPage.nextCursor)
  const [isLoadingMore, startLoadingMore] = useTransition()

  const loadMore = (cursor: string) => {
    startLoadingMore(async () => {
      const page = await loadMoreTransactions(cursor)
      setTransactions((current) => [...current, ...page.items])
      setNextCursor(page.nextCursor)
    })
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

      {nextCursor && (
        <Button variant="secondary" size="sm" isLoading={isLoadingMore} onClick={() => loadMore(nextCursor)}>
          {t('loadMore')}
        </Button>
      )}
    </div>
  )
}

function LedgerRow({ transaction }: { transaction: CreditTransaction }) {
  const t = useT(creditsMessages)
  const locale = useLocale()

  const isSpent = transaction.amount < 0
  const sign = isSpent ? '−' : '+'
  const amount = formatNumber(Math.abs(transaction.amount), locale)

  return (
    <tr>
      <td className={cn(cellClasses, 'whitespace-nowrap text-muted tabular-nums')}>
        <LocalDate value={transaction.createdAt} withTime />
      </td>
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
