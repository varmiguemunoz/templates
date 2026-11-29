'use client'

import { UserButton } from '@clerk/nextjs'
import { localePath } from '@/modules/core/lib/i18n'
import { useLocale } from '@/modules/core/lib/LocaleProvider'

const railStyles = {
  rootBox: 'w-full',
  userButtonTrigger: 'w-full justify-start rounded-ui px-2 py-1.5 hover:bg-rail-raised focus-visible:outline-rail-ink',
  userButtonBox: 'flex-row-reverse gap-3',
  userButtonOuterIdentifier: 'text-rail-ink text-sm font-medium truncate',
}

export function UserMenu() {
  const locale = useLocale()
  return (
    <UserButton
      showName
      userProfileMode="navigation"
      userProfileUrl={localePath(locale, '/account')}
      appearance={{ elements: railStyles }}
    />
  )
}
