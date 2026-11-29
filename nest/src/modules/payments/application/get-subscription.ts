import { hasActivePlan } from '@/modules/payments/domain/billing-account'
import type { BillingAccountRepository } from '@/modules/payments/domain/billing-account.repository'

export class GetSubscription {
  constructor(private readonly accounts: BillingAccountRepository) {}

  async execute(userId: string) {
    const account = await this.accounts.findByUserId(userId)

    return {
      subscription: account?.subscription ?? null,
      hasActivePlan: hasActivePlan(account),
      canManageBilling: Boolean(account?.customerId),
    }
  }
}
