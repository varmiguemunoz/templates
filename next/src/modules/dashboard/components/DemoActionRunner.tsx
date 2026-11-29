'use client'

import { useState, useTransition } from 'react'
import { LuCircleAlert, LuCircleCheck, LuPlay } from 'react-icons/lu'
import { Button } from '@/modules/core/design-system/Button'
import { useLocale, useT } from '@/modules/core/lib/LocaleProvider'
import { formatNumber } from '@/modules/core/utils/format'
import { type CreditShortage, InsufficientCreditsModal } from '@/modules/credits/components/InsufficientCreditsModal'
import { dashboardMessages } from '@/modules/dashboard/messages'
import { DEMO_ACTION_COST } from '@/modules/dashboard/lib/demo-action'
import { type DemoActionResult, runDemoAction } from '@/modules/dashboard/server/actions'

export function DemoActionRunner() {
  const t = useT(dashboardMessages)
  const locale = useLocale()
  const [isRunning, startRunning] = useTransition()
  const [result, setResult] = useState<DemoActionResult | null>(null)
  const [shortage, setShortage] = useState<CreditShortage | null>(null)

  const run = () => {
    startRunning(async () => {
      const actionResult = await runDemoAction()
      setResult(actionResult)
      if (actionResult.status === 'insufficient_credits') setShortage(actionResult)
    })
  }

  return (
    <>
      <div className="flex flex-wrap items-center gap-4">
        <Button icon={<LuPlay aria-hidden />} isLoading={isRunning} onClick={run}>
          {t('run')}
        </Button>
        <span className="text-sm text-muted">{t('costLabel', { cost: DEMO_ACTION_COST })}</span>
      </div>

      <div role="status" className="min-h-5 text-sm">
        {result?.status === 'done' && (
          <p className="flex items-center gap-2 text-success">
            <LuCircleCheck aria-hidden className="size-4" />
            {t('done', { balance: formatNumber(result.balance, locale) })}
          </p>
        )}
        {result?.status === 'failed' && (
          <p className="flex items-center gap-2 text-danger">
            <LuCircleAlert aria-hidden className="size-4" />
            {t('failed')}
          </p>
        )}
      </div>

      <InsufficientCreditsModal shortage={shortage} onClose={() => setShortage(null)} />
    </>
  )
}
