'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { type Locale, SUPPORTED_LOCALES } from '@/modules/core/lib/i18n'
import { useLocale, useT } from '@/modules/core/lib/LocaleProvider'
import { coreMessages } from '@/modules/core/messages'
import { cn } from '@/modules/core/utils/cn'

const LANGUAGE_NAMES: Record<Locale, string> = { es: 'Español', en: 'English' }

const onPaperClasses = 'text-muted hover:text-ink aria-[current=true]:bg-sunken aria-[current=true]:text-ink'
const onRailClasses = 'text-rail-muted hover:text-rail-ink aria-[current=true]:bg-rail-raised aria-[current=true]:text-rail-ink'

function swapLocale(pathname: string, locale: Locale) {
  const [, , ...rest] = pathname.split('/')
  return ['', locale, ...rest].join('/')
}

export function LocaleSwitch({ onRail = false }: { onRail?: boolean }) {
  const t = useT(coreMessages)
  const currentLocale = useLocale()
  const pathname = usePathname()

  return (
    <nav aria-label={t('language')} className="flex gap-1">
      {SUPPORTED_LOCALES.map((locale) => (
        <Link
          key={locale}
          href={swapLocale(pathname, locale)}
          hrefLang={locale}
          lang={locale}
          aria-label={LANGUAGE_NAMES[locale]}
          aria-current={locale === currentLocale}
          prefetch={false}
          className={cn(
            'rounded-ui px-2 py-1 font-label text-xs font-semibold uppercase transition-colors',
            onRail ? onRailClasses : onPaperClasses,
          )}
        >
          {locale}
        </Link>
      ))}
    </nav>
  )
}
