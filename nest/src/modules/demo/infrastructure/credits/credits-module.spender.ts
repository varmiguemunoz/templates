import { Injectable } from '@nestjs/common'
import { ConsumeCredits } from '@/modules/credits/application/consume-credits'
import type { CreditSpender } from '@/modules/demo/domain/credit-spender'

@Injectable()
export class CreditsModuleSpender implements CreditSpender {
  constructor(private readonly consumeCredits: ConsumeCredits) {}

  async spend(userId: string, amount: number, description: string) {
    const { balance } = await this.consumeCredits.execute({ userId, amount, description })
    return balance
  }
}
