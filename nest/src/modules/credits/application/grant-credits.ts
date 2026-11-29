import type { CreditAccountRepository } from '@/modules/credits/domain/credit-account.repository'
import type { CreditLedger } from '@/modules/credits/domain/credit-ledger'
import { assertPositiveCredits } from '@/modules/credits/domain/credit-rules'
import type { CreditReason } from '@/modules/credits/domain/credit-transaction'
import type { EnsureCreditAccount } from './ensure-credit-account'

export interface GrantCreditsInput {
  userId: string
  amount: number
  reason: Exclude<CreditReason, 'usage'>
  description: string
  idempotencyKey: string
}

export class GrantCredits {
  constructor(
    private readonly ensureCreditAccount: EnsureCreditAccount,
    private readonly accounts: CreditAccountRepository,
    private readonly ledger: CreditLedger,
  ) {}

  async execute(input: GrantCreditsInput): Promise<void> {
    assertPositiveCredits(input.amount)
    await this.ensureCreditAccount.execute(input.userId)

    const { wasRecorded } = await this.ledger.recordOnce(input)
    if (!wasRecorded) return

    await this.accounts.add(input.userId, input.amount)
  }
}
