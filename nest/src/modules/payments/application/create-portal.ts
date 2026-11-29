import { DomainError } from '@/shared/domain/domain-error'
import type { BillingAccountRepository } from '@/modules/payments/domain/billing-account.repository'
import type { PaymentGateway } from '@/modules/payments/domain/payment-gateway'

export class CreatePortal {
  constructor(
    private readonly accounts: BillingAccountRepository,
    private readonly gateway: PaymentGateway,
  ) {}

  async execute(userId: string, returnUrl: string) {
    const account = await this.accounts.findByUserId(userId)
    if (!account?.customerId) throw new DomainError('NOT_FOUND', 'No billing account yet')
    return this.gateway.createPortal(account.customerId, returnUrl)
  }
}
