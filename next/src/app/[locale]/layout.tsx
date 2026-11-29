import '@/modules/core/design-system/app.css'
import type { Metadata, Viewport } from 'next'
import { AuthProvider } from '@/modules/auth/components/AuthProvider'
import { appConfig } from '@/modules/core/lib/app-config'
import { SUPPORTED_LOCALES } from '@/modules/core/lib/i18n'
import { LocaleProvider } from '@/modules/core/lib/LocaleProvider'
import { getLocale } from '@/modules/core/server/i18n'
import { activeTheme } from '@/modules/core/theme/active-theme'
import { themeStyle } from '@/modules/core/theme/theme-style'

export const metadata: Metadata = {
  title: { default: appConfig.name, template: `%s · ${appConfig.name}` },
  icons: { icon: '/favicon.svg' },
  referrer: 'strict-origin-when-cross-origin',
}

export const viewport: Viewport = {
  themeColor: activeTheme.colors.rail,
  colorScheme: activeTheme.colorScheme,
}

export function generateStaticParams() {
  return SUPPORTED_LOCALES.map((locale) => ({ locale }))
}

export default async function RootLayout({ children }: LayoutProps<'/[locale]'>) {
  const locale = await getLocale()

  return (
    <html lang={locale} style={themeStyle(activeTheme)}>
      <body>
        <LocaleProvider locale={locale}>
          <AuthProvider locale={locale}>{children}</AuthProvider>
        </LocaleProvider>
        <div id="overlay-root" />
      </body>
    </html>
  )
}
