import type { CreditSpender } from '@/modules/demo/domain/credit-spender'

const DEMO_ACTION_COST = 1

export class RunDemoAction {
  constructor(private readonly credits: CreditSpender) {}

  async execute(userId: string) {
    const balance = await this.credits.spend(userId, DEMO_ACTION_COST, 'Demo action')
    return { cost: DEMO_ACTION_COST, balance, completedAt: new Date() }
  }
}
