import { LuHistory } from 'react-icons/lu'
import { requireUserId } from '@/modules/auth/server/session'
import { StateMessage } from '@/modules/core/components/StateMessage'
import { getT } from '@/modules/core/server/i18n'
import { LedgerTable } from '@/modules/credits/components/LedgerTable'
import { creditsMessages } from '@/modules/credits/messages'
import { getTransactions } from '@/modules/credits/server/credits'

export async function Ledger() {
  const t = await getT(creditsMessages)
  const firstPage = await getTransactions(await requireUserId())

  if (firstPage.items.length === 0) {
    return <StateMessage icon={<LuHistory aria-hidden className="size-5" />} title={t('emptyHistory')} body={t('emptyHistoryBody')} />
  }

  const newestTransactionId = firstPage.items[0].id
  return <LedgerTable key={newestTransactionId} firstPage={firstPage} />
}
