'use client'

import { Button } from '@/modules/core/design-system/Button'
import { Stamp, type StampInk } from '@/modules/core/design-system/Stamp'
import { useLocale, useT } from '@/modules/core/lib/LocaleProvider'
import { formatMoney, formatNumber, formatPricePerCredit } from '@/modules/core/utils/format'
import { CheckoutError } from '@/modules/payments/components/CheckoutError'
import { useCheckout } from '@/modules/payments/hooks/useCheckout'
import type { Product } from '@/modules/payments/lib/types'
import { paymentsMessages } from '@/modules/payments/messages'

const STAMP_INKS: StampInk[] = [1, 2, 3]

export function PackList({ packs }: { packs: Product[] }) {
  const { startCheckout, productIdInCheckout, hasFailed } = useCheckout()

  return (
    <div className="flex flex-col gap-4">
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {packs.map((pack, index) => (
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
  ink: StampInk
  productIdInCheckout?: string
  onBuy: (productId: string) => void
}

function PackStamp({ pack, ink, productIdInCheckout, onBuy }: PackStampProps) {
  const t = useT(paymentsMessages)
  const locale = useLocale()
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
