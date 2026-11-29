import type { CreditAccountRepository } from '@/modules/credits/domain/credit-account.repository'
import type { CreditLedger } from '@/modules/credits/domain/credit-ledger'

export class EnsureCreditAccount {
  constructor(
    private readonly accounts: CreditAccountRepository,
    private readonly ledger: CreditLedger,
    private readonly welcomeCredits: number,
  ) {}

  async execute(userId: string): Promise<number> {
    const balance = await this.accounts.findBalance(userId)
    if (balance !== null) return balance

    await this.recordWelcomeCredits(userId)
    return this.accounts.createIfMissing(userId, this.welcomeCredits)
  }

  private async recordWelcomeCredits(userId: string) {
    if (this.welcomeCredits === 0) return

    await this.ledger.recordOnce({
      userId,
      amount: this.welcomeCredits,
      reason: 'signup',
      description: 'Welcome credits',
      idempotencyKey: `signup:${userId}`,
    })
  }
}
