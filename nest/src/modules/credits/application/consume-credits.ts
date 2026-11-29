import type { CreditAccountRepository } from '@/modules/credits/domain/credit-account.repository'
import type { CreditLedger } from '@/modules/credits/domain/credit-ledger'
import { assertPositiveCredits, insufficientCreditsError } from '@/modules/credits/domain/credit-rules'
import type { EnsureCreditAccount } from './ensure-credit-account'

export interface ConsumeCreditsInput {
  userId: string
  amount: number
  description: string
}

export class ConsumeCredits {
  constructor(
    private readonly ensureCreditAccount: EnsureCreditAccount,
    private readonly accounts: CreditAccountRepository,
    private readonly ledger: CreditLedger,
  ) {}

  async execute({ userId, amount, description }: ConsumeCreditsInput): Promise<{ balance: number }> {
    assertPositiveCredits(amount)
    const balanceBefore = await this.ensureCreditAccount.execute(userId)

    const balanceAfter = await this.accounts.subtractIfEnough(userId, amount)
    if (balanceAfter === null) throw insufficientCreditsError(amount, balanceBefore)

    await this.ledger.recordOnce({ userId, amount: -amount, reason: 'usage', description, idempotencyKey: null })
    return { balance: balanceAfter }
  }
}
