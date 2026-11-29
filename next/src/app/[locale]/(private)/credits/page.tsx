import { Suspense } from 'react'
import { PageHeader } from '@/modules/core/components/PageHeader'
import { getT } from '@/modules/core/server/i18n'
import { BalanceStamp, BalanceStampSkeleton } from '@/modules/credits/components/BalanceStamp'
import { Ledger } from '@/modules/credits/components/Ledger'
import { LedgerSkeleton } from '@/modules/credits/components/LedgerSkeleton'
import { creditsMessages } from '@/modules/credits/messages'
import { PackStore, PackStoreSkeleton } from '@/modules/payments/components/PackStore'

export default async function CreditsPage() {
  const t = await getT(creditsMessages)

  const balance = (
    <Suspense fallback={<BalanceStampSkeleton size="lg" />}>
      <BalanceStamp size="lg" />
    </Suspense>
  )

  return (
    <>
      <PageHeader title={t('credits')} description={t('creditsDescription')} actions={balance} />

      <div className="flex flex-col gap-14">
        <section aria-labelledby="buy-credits-title">
          <h2 id="buy-credits-title" className="title-display text-section-title">
            {t('buyCredits')}
          </h2>
          <p className="mt-1 text-sm text-muted">{t('buyCreditsDescription')}</p>
          <div className="mt-5">
            <Suspense fallback={<PackStoreSkeleton />}>
              <PackStore />
            </Suspense>
          </div>
        </section>

        <section aria-labelledby="history-title">
          <h2 id="history-title" className="title-display mb-5 text-section-title">
            {t('history')}
          </h2>
          <Suspense fallback={<LedgerSkeleton />}>
            <Ledger />
          </Suspense>
        </section>
      </div>
    </>
  )
}
