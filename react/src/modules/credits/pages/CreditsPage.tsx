import { Suspense } from 'react'
import { PageHeader } from '@/modules/core/components/PageHeader'
import { useT } from '@/modules/core/lib/i18n'
import { BalanceStamp } from '@/modules/credits/components/BalanceStamp'
import { LedgerSkeleton } from '@/modules/credits/components/LedgerSkeleton'
import { LedgerTable } from '@/modules/credits/components/LedgerTable'
import { creditsMessages } from '@/modules/credits/messages'
import { PackStore } from '@/modules/payments'

export function CreditsPage() {
  const t = useT(creditsMessages)

  return (
    <>
      <PageHeader title={t('credits')} description={t('creditsDescription')} actions={<BalanceStamp size="lg" />} />

      <div className="flex flex-col gap-14">
        <section aria-labelledby="buy-credits-title">
          <h2 id="buy-credits-title" className="title-display text-section-title">
            {t('buyCredits')}
          </h2>
          <p className="mt-1 text-sm text-muted">{t('buyCreditsDescription')}</p>
          <div className="mt-5">
            <PackStore />
          </div>
        </section>

        <section aria-labelledby="history-title">
          <h2 id="history-title" className="title-display mb-5 text-section-title">
            {t('history')}
          </h2>
          <Suspense fallback={<LedgerSkeleton />}>
            <LedgerTable />
          </Suspense>
        </section>
      </div>
    </>
  )
}
