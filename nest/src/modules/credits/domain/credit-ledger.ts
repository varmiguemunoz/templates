import type { CreditTransaction, NewCreditTransaction } from './credit-transaction'

export const CREDIT_LEDGER = Symbol('CreditLedger')

export interface CreditPage {
  items: CreditTransaction[]
  nextCursor: string | null
}

export interface CreditLedger {
  recordOnce(transaction: NewCreditTransaction): Promise<{ wasRecorded: boolean }>
  list(userId: string, options: { cursor?: string; limit: number }): Promise<CreditPage>
}
