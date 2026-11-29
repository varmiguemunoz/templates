'use client'

import { createContext, type ReactNode, use } from 'react'
import { createTranslator, type Dictionary, type Locale } from '@/modules/core/lib/i18n'

const LocaleContext = createContext<Locale | null>(null)

export function LocaleProvider({ locale, children }: { locale: Locale; children: ReactNode }) {
  return <LocaleContext value={locale}>{children}</LocaleContext>
}

export function useLocale() {
  const locale = use(LocaleContext)
  if (!locale) throw new Error('useLocale must be used inside LocaleProvider')
  return locale
}

export function useT<Key extends string>(dictionary: Dictionary<Key>) {
  return createTranslator(dictionary, useLocale())
}
