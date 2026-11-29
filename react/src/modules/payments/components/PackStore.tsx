import { useSuspenseQuery } from '@tanstack/react-query'
import { Suspense } from 'react'
import { Button } from '@/modules/core/design-system/Button'
import { Skeleton } from '@/modules/core/design-system/Skeleton'
import { Stamp, type StampInk } from '@/modules/core/design-system/Stamp'
import { useLocale, useT } from '@/modules/core/lib/i18n'
import { formatMoney, formatNumber, formatPricePerCredit } from '@/modules/core/utils/format'
import { CheckoutError } from '@/modules/payments/components/CheckoutError'
import { paymentsQueries } from '@/modules/payments/hooks/payments.queries'
import { useCheckout } from '@/modules/payments/hooks/useCheckout'
import { paymentsMessages } from '@/modules/payments/messages'
import type { Product } from '@/modules/payments/services/payments.service'

const STAMP_INKS: StampInk[] = [1, 2, 3]

export function PackStore() {
  return (
    <Suspense fallback={<PackStoreSkeleton />}>
      <PackList />
    </Suspense>
  )
}

function PackList() {
  const { data: catalog } = useSuspenseQuery(paymentsQueries.catalog())
  const { startCheckout, productIdInCheckout, hasFailed } = useCheckout()

  return (
    <div className="flex flex-col gap-4">
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {catalog.packs.map((pack, index) => (
          <li key={pack.id}>
            <PackStamp
              pack={pack}
              ink={STAMP_INKS[index % STAMP_INKS.length]}
              productIdInCheckout={productIdInCheckout}
              onBuy={startCheckout}
            />
          </li>
        ))}
      </ul>
      {hasFailed && <CheckoutError />}
    </div>
  )
}

interface PackStampProps {
  pack: Product
  ink?: StampInk
  productIdInCheckout?: string
  onBuy: (productId: string) => void
}

function PackStamp({ pack, ink, productIdInCheckout, onBuy }: PackStampProps) {
  const t = useT(paymentsMessages)
  const { locale } = useLocale()
  const { amountInCents, currency } = pack.price

  const isThisPackInCheckout = productIdInCheckout === pack.id
  const credits = formatNumber(pack.credits, locale)
  const unit = t('creditsUnit')

  return (
    <Stamp value={credits} unit={unit} ink={ink}>
      <div className="mt-6 flex items-end justify-between gap-3">
        <div>
          <p className="numeric text-xl">{formatMoney(amountInCents, currency, locale)}</p>
          <p className="numeric text-xs text-muted">
            {t('perCredit', { price: formatPricePerCredit(amountInCents, pack.credits, currency, locale) })}
          </p>
        </div>
        <Button
          size="sm"
          isLoading={isThisPackInCheckout}
          disabled={productIdInCheckout !== undefined}
          onClick={() => onBuy(pack.id)}
          aria-label={`${t('buyOnce')}: ${credits} ${unit}`}
        >
          {isThisPackInCheckout ? t('redirecting') : t('buyOnce')}
        </Button>
      </div>
    </Stamp>
  )
}

function PackStoreSkeleton() {
  return (
    <div aria-hidden className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      <Skeleton className="h-36" />
      <Skeleton className="h-36" />
      <Skeleton className="h-36" />
    </div>
  )
}
