import { appConfig } from '@/modules/core/lib/app-config'
import { isLocale, type Locale } from '@/modules/core/lib/i18n'

export const LOCALE_COOKIE = 'locale'

const PUBLIC_PAGES = ['/pricing', '/sign-in', '/sign-up']

export function readLocaleFromPath(pathname: string): Locale | null {
  const firstSegment = pathname.split('/')[1]
  return isLocale(firstSegment) ? firstSegment : null
}

export function pickLocale(cookieLocale: string | undefined, acceptLanguage: string | null): Locale {
  if (isLocale(cookieLocale)) return cookieLocale

  const preferredLanguages = (acceptLanguage ?? '').split(',').map((language) => language.trim().slice(0, 2).toLowerCase())
  return preferredLanguages.find(isLocale) ?? appConfig.defaultLocale
}

export function isPublicPage(pathname: string, locale: Locale) {
  const pagePath = pathname.slice(`/${locale}`.length) || '/'
  return PUBLIC_PAGES.some((publicPage) => pagePath === publicPage || pagePath.startsWith(`${publicPage}/`))
}
