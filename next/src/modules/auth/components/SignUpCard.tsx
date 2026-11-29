'use client'

import { SignUp } from '@clerk/nextjs'
import { useSearchParams } from 'next/navigation'
import { ClerkCard } from '@/modules/auth/components/ClerkCard'
import { localePath } from '@/modules/core/lib/i18n'
import { useLocale } from '@/modules/core/lib/LocaleProvider'
import { safeRedirectPath } from '@/modules/core/utils/safe-redirect-path'

export function SignUpCard() {
  const locale = useLocale()
  const redirectPath = safeRedirectPath(useSearchParams().get('redirect'), localePath(locale, '/'))
  const signInUrl = `${localePath(locale, '/sign-in')}?redirect=${encodeURIComponent(redirectPath)}`

  return (
    <ClerkCard>
      <SignUp routing="hash" signInUrl={signInUrl} forceRedirectUrl={redirectPath} />
    </ClerkCard>
  )
}
