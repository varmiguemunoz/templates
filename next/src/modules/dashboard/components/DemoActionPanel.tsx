import { Suspense } from 'react'
import { requireUserId } from '@/modules/auth/server/session'
import { Skeleton } from '@/modules/core/design-system/Skeleton'
import { getT } from '@/modules/core/server/i18n'
import { CreditGate } from '@/modules/credits/components/CreditGate'
import { getBalance } from '@/modules/credits/server/credits'
import { DemoActionRunner } from '@/modules/dashboard/components/DemoActionRunner'
import { dashboardMessages } from '@/modules/dashboard/messages'
import { DEMO_ACTION_COST } from '@/modules/dashboard/lib/demo-action'

export async function DemoActionPanel() {
  const t = await getT(dashboardMessages)

  return (
    <section aria-labelledby="demo-title" className="flex flex-col gap-4 rounded-ui border border-line bg-surface p-6">
      <div>
        <h2 id="demo-title" className="title-display text-section-title">
          {t('demoTitle')}
        </h2>
        <p className="mt-1 max-w-prose text-sm text-muted">{t('demoBody', { cost: DEMO_ACTION_COST })}</p>
      </div>

      <Suspense fallback={<Skeleton className="h-10 w-56" />}>
        <GatedDemoAction />
      </Suspense>
    </section>
  )
}

async function GatedDemoAction() {
  const balance = await getBalance(await requireUserId())

  return (
    <CreditGate cost={DEMO_ACTION_COST} balance={balance}>
      <DemoActionRunner />
    </CreditGate>
  )
}
