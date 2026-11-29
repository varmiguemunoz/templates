import { Suspense } from 'react'
import { SignInCard } from '@/modules/auth/components/SignInCard'

export default function SignInPage() {
  return (
    <Suspense>
      <SignInCard />
    </Suspense>
  )
}
