import { appConfig, type Locale } from '@/modules/core/lib/app-config'

export type { Locale }

export const SUPPORTED_LOCALES: Locale[] = ['es', 'en']

type Messages<Key extends string> = Record<Key, string>
export type Dictionary<Key extends string> = Record<Locale, Messages<Key>>
export type Translate<Key extends string> = (key: Key, values?: Record<string, string | number>) => string

export function defineMessages<const Key extends string>(spanish: Messages<Key>, english: Messages<NoInfer<Key>>): Dictionary<Key> {
  return { es: spanish, en: english }
}

export function isLocale(value: string | undefined): value is Locale {
  return SUPPORTED_LOCALES.includes(value as Locale)
}

export function toLocale(value: string | undefined): Locale {
  return isLocale(value) ? value : appConfig.defaultLocale
}

export function createTranslator<Key extends string>(dictionary: Dictionary<Key>, locale: Locale): Translate<Key> {
  return (key, values = {}) => {
    let text = dictionary[locale][key]
    for (const [name, value] of Object.entries(values)) {
      text = text.replaceAll(`{${name}}`, String(value))
    }
    return text
  }
}

export function localePath(locale: Locale, path: string) {
  return path === '/' ? `/${locale}` : `/${locale}${path}`
}
