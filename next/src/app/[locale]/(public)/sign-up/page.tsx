import { Suspense } from 'react'
import { SignUpCard } from '@/modules/auth/components/SignUpCard'

export default function SignUpPage() {
  return (
    <Suspense>
      <SignUpCard />
    </Suspense>
  )
}
