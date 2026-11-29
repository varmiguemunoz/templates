import { DomainError } from '@/shared/domain/domain-error'
import { hasActivePlan } from '@/modules/payments/domain/billing-account'
import type { BillingAccountRepository } from '@/modules/payments/domain/billing-account.repository'
import type { PaymentGateway } from '@/modules/payments/domain/payment-gateway'
import type { ProductCatalog } from '@/modules/payments/domain/product-catalog'

export interface CheckoutUrls {
  successUrl: string
  cancelUrl: string
}

export class CreateCheckout {
  constructor(
    private readonly catalog: ProductCatalog,
    private readonly accounts: BillingAccountRepository,
    private readonly gateway: PaymentGateway,
  ) {}

  async execute(userId: string, productId: string, urls: CheckoutUrls) {
    const product = await this.catalog.find(productId)
    if (!product) throw new DomainError('NOT_FOUND', 'Product not found', { productId })

    const account = await this.accounts.findByUserId(userId)
    if (product.kind === 'plan' && hasActivePlan(account)) {
      throw new DomainError('CONFLICT', 'You already have an active plan; change it from billing')
    }

    return this.gateway.createCheckout({ product, userId, customerId: account?.customerId ?? null, ...urls })
  }
}
