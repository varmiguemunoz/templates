'use client'

import { useT } from '@/modules/core/lib/LocaleProvider'
import type { BillingInterval } from '@/modules/payments/lib/types'
import { paymentsMessages } from '@/modules/payments/messages'

interface BillingIntervalPickerProps {
  intervals: BillingInterval[]
  selected: BillingInterval
  onChange: (interval: BillingInterval) => void
}

const optionClasses =
  'cursor-pointer rounded-[calc(var(--app-radius)-2px)] px-4 py-1.5 text-sm font-medium text-muted transition-colors hover:text-ink has-checked:bg-rail has-checked:text-rail-ink has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent'

export function BillingIntervalPicker({ intervals, selected, onChange }: BillingIntervalPickerProps) {
  const t = useT(paymentsMessages)

  return (
    <fieldset>
      <legend className="sr-only">{t('period')}</legend>
      <div className="inline-flex rounded-ui border border-line-strong bg-surface p-1">
        {intervals.map((interval) => (
          <label key={interval} className={optionClasses}>
            <input
              type="radio"
              name="billing-interval"
              value={interval}
              checked={interval === selected}
              onChange={() => onChange(interval)}
              className="sr-only"
            />
            {t(interval)}
          </label>
        ))}
      </div>
    </fieldset>
  )
}
