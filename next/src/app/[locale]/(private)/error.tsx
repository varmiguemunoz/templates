'use client'

import { SectionError } from '@/modules/core/components/SectionError'

export default function PrivateError({ retry }: { retry: () => void }) {
  return <SectionError onRetry={retry} />
}
