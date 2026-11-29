'use client'

import { useLocale } from '@/modules/core/lib/LocaleProvider'
import { formatDateTime, formatLongDate } from '@/modules/core/utils/format'

interface LocalDateProps {
  value: string
  withTime?: boolean
}

export function LocalDate({ value, withTime = false }: LocalDateProps) {
  const locale = useLocale()
  const text = withTime ? formatDateTime(value, locale) : formatLongDate(value, locale)

  return (
    <time dateTime={value} suppressHydrationWarning>
      {text}
    </time>
  )
}
