import type { CreditLedger, CreditPage } from '@/modules/credits/domain/credit-ledger'

export class ListTransactions {
  constructor(private readonly ledger: CreditLedger) {}

  execute(userId: string, options: { cursor?: string; limit: number }): Promise<CreditPage> {
    return this.ledger.list(userId, options)
  }
}
