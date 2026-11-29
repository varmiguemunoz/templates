import { ClerkProvider } from '@clerk/nextjs'
import { esES } from '@clerk/localizations/es-ES'
import type { ReactNode } from 'react'
import { clerkAppearance } from '@/modules/auth/lib/clerk-appearance'
import { type Locale, localePath } from '@/modules/core/lib/i18n'

interface AuthProviderProps {
  locale: Locale
  children: ReactNode
}

export function AuthProvider({ locale, children }: AuthProviderProps) {
  return (
    <ClerkProvider
      localization={locale === 'es' ? esES : undefined}
      appearance={clerkAppearance}
      signInUrl={localePath(locale, '/sign-in')}
      signUpUrl={localePath(locale, '/sign-up')}
      afterSignOutUrl={localePath(locale, '/sign-in')}
    >
      {children}
    </ClerkProvider>
  )
}
