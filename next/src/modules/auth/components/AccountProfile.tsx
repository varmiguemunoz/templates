'use client'

import { UserProfile } from '@clerk/nextjs'
import { ClerkCard } from '@/modules/auth/components/ClerkCard'

const fullWidthProfile = {
  rootBox: 'w-full',
  cardBox: 'w-full max-w-none shadow-none border border-line',
}

export function AccountProfile() {
  return (
    <ClerkCard>
      <UserProfile routing="hash" appearance={{ elements: fullWidthProfile }} />
    </ClerkCard>
  )
}
