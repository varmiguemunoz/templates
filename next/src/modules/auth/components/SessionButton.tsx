'use client'

import { useAuth } from '@clerk/nextjs'
import { authMessages } from '@/modules/auth/messages'
import { ButtonLink } from '@/modules/core/design-system/Button'
import { useT } from '@/modules/core/lib/LocaleProvider'

export function SessionButton() {
  const t = useT(authMessages)
  const { isLoaded, isSignedIn } = useAuth()

  if (!isLoaded) return null

  if (isSignedIn) {
    return (
      <ButtonLink href="/" size="sm">
        {t('openApp')}
      </ButtonLink>
    )
  }

  return (
    <ButtonLink href="/sign-in" size="sm" variant="secondary">
      {t('signIn')}
    </ButtonLink>
  )
}
