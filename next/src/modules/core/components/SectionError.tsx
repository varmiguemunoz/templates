'use client'

import { LuRotateCcw, LuTriangleAlert } from 'react-icons/lu'
import { StateMessage } from '@/modules/core/components/StateMessage'
import { Button } from '@/modules/core/design-system/Button'
import { useT } from '@/modules/core/lib/LocaleProvider'
import { coreMessages } from '@/modules/core/messages'

export function SectionError({ onRetry }: { onRetry: () => void }) {
  const t = useT(coreMessages)

  const retryButton = (
    <Button variant="secondary" icon={<LuRotateCcw aria-hidden />} onClick={onRetry}>
      {t('retry')}
    </Button>
  )

  return (
    <StateMessage
      tone="danger"
      headingLevel="h1"
      icon={<LuTriangleAlert aria-hidden className="size-5" />}
      title={t('errorTitle')}
      body={t('errorBody')}
      action={retryButton}
    />
  )
}
