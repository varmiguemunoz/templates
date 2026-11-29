import { LuCircleAlert, LuCircleCheck, LuPlay } from 'react-icons/lu'
import { Button } from '@/modules/core/design-system/Button'
import { useLocale, useT } from '@/modules/core/lib/i18n'
import { formatNumber } from '@/modules/core/utils/format'
import { CreditGate } from '@/modules/credits'
import { useRunDemoAction } from '@/modules/dashboard/hooks/useRunDemoAction'
import { dashboardMessages } from '@/modules/dashboard/messages'

const DEMO_ACTION_COST = 1

export function DemoActionPanel() {
  const t = useT(dashboardMessages)
  const { locale } = useLocale()
  const { run, isRunning, newBalance, hasFailed } = useRunDemoAction()

  return (
    <section aria-labelledby="demo-title" className="flex flex-col gap-4 rounded-ui border border-line bg-surface p-6">
      <div>
        <h2 id="demo-title" className="title-display text-section-title">
          {t('demoTitle')}
        </h2>
        <p className="mt-1 max-w-prose text-sm text-muted">{t('demoBody', { cost: DEMO_ACTION_COST })}</p>
      </div>

      <CreditGate cost={DEMO_ACTION_COST}>
        <div className="flex flex-wrap items-center gap-4">
          <Button icon={<LuPlay aria-hidden />} isLoading={isRunning} onClick={run}>
            {t('run')}
          </Button>
          <span className="text-sm text-muted">{t('costLabel', { cost: DEMO_ACTION_COST })}</span>
        </div>
      </CreditGate>

      <div role="status" className="min-h-5 text-sm">
        {newBalance !== undefined && (
          <p className="flex items-center gap-2 text-success">
            <LuCircleCheck aria-hidden className="size-4" />
            {t('done', { balance: formatNumber(newBalance, locale) })}
          </p>
        )}
        {hasFailed && (
          <p className="flex items-center gap-2 text-danger">
            <LuCircleAlert aria-hidden className="size-4" />
            {t('failed')}
          </p>
        )}
      </div>
    </section>
  )
}
