import { clerkMiddleware } from '@clerk/nextjs/server'
import { type NextRequest, NextResponse } from 'next/server'
import { localePath, type Locale } from '@/modules/core/lib/i18n'
import { isPublicPage, LOCALE_COOKIE, pickLocale, readLocaleFromPath } from '@/modules/core/lib/locale-routing'

const ONE_YEAR_IN_SECONDS = 60 * 60 * 24 * 365

export default clerkMiddleware(async (auth, request) => {
  const locale = readLocaleFromPath(request.nextUrl.pathname)
  if (!locale) return redirectToLocalizedPath(request)

  if (!isPublicPage(request.nextUrl.pathname, locale)) {
    const { userId } = await auth()
    if (!userId) return redirectToSignIn(request, locale)
  }

  return continueAndRememberLocale(request, locale)
})

function redirectToLocalizedPath(request: NextRequest) {
  const locale = pickLocale(request.cookies.get(LOCALE_COOKIE)?.value, request.headers.get('accept-language'))
  const url = request.nextUrl.clone()
  url.pathname = localePath(locale, request.nextUrl.pathname)
  return NextResponse.redirect(url)
}

function redirectToSignIn(request: NextRequest, locale: Locale) {
  const url = request.nextUrl.clone()
  const returnPath = `${request.nextUrl.pathname}${request.nextUrl.search}`
  url.pathname = localePath(locale, '/sign-in')
  url.search = `?redirect=${encodeURIComponent(returnPath)}`
  return NextResponse.redirect(url)
}

function continueAndRememberLocale(request: NextRequest, locale: Locale) {
  const response = NextResponse.next()
  if (request.cookies.get(LOCALE_COOKIE)?.value !== locale) {
    response.cookies.set(LOCALE_COOKIE, locale, { path: '/', maxAge: ONE_YEAR_IN_SECONDS, sameSite: 'lax' })
  }
  return response
}

export const config = {
  matcher: ['/((?!_next|webhooks|fonts|favicon.svg|.*\\.[\\w]+$).*)'],
}
