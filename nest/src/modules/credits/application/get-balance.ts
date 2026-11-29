import type { EnsureCreditAccount } from './ensure-credit-account'

export class GetBalance {
  constructor(private readonly ensureCreditAccount: EnsureCreditAccount) {}

  async execute(userId: string): Promise<{ balance: number }> {
    const balance = await this.ensureCreditAccount.execute(userId)
    return { balance }
  }
}
