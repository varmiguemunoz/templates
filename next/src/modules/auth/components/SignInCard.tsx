'use client'

import { SignIn } from '@clerk/nextjs'
import { useSearchParams } from 'next/navigation'
import { ClerkCard } from '@/modules/auth/components/ClerkCard'
import { localePath } from '@/modules/core/lib/i18n'
import { useLocale } from '@/modules/core/lib/LocaleProvider'
import { safeRedirectPath } from '@/modules/core/utils/safe-redirect-path'

export function SignInCard() {
  const locale = useLocale()
  const redirectPath = safeRedirectPath(useSearchParams().get('redirect'), localePath(locale, '/'))
  const signUpUrl = `${localePath(locale, '/sign-up')}?redirect=${encodeURIComponent(redirectPath)}`

  return (
    <ClerkCard>
      <SignIn routing="hash" signUpUrl={signUpUrl} forceRedirectUrl={redirectPath} />
    </ClerkCard>
  )
}
