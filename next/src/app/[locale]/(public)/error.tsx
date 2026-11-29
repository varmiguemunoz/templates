'use client'

import { SectionError } from '@/modules/core/components/SectionError'

export default function PublicError({ retry }: { retry: () => void }) {
  return <SectionError onRetry={retry} />
}
