import { newBillingAccount, type BillingAccount } from '@/modules/payments/domain/billing-account'
import type { BillingAccountRepository } from '@/modules/payments/domain/billing-account.repository'
import type { CreditGranter } from '@/modules/payments/domain/credit-granter'
import type {
  CheckoutCompletedEvent,
  InvoicePaidEvent,
  PaymentEvent,
  SubscriptionChangedEvent,
} from '@/modules/payments/domain/payment-event'
import { isSubscription, type Product } from '@/modules/payments/domain/product'
import type { ProductCatalog } from '@/modules/payments/domain/product-catalog'

export class HandlePaymentEvent {
  constructor(
    private readonly catalog: ProductCatalog,
    private readonly accounts: BillingAccountRepository,
    private readonly credits: CreditGranter,
  ) {}

  async execute(event: PaymentEvent): Promise<void> {
    const product = await this.catalog.find(event.productId)
    if (!product) return

    const account = (await this.accounts.findByUserId(event.userId)) ?? newBillingAccount(event.userId)

    if (event.type === 'checkout_completed') await this.onCheckoutCompleted(event, product, account)
    if (event.type === 'invoice_paid') await this.onInvoicePaid(event, product)
    if (event.type === 'subscription_changed') await this.onSubscriptionChanged(event, product, account)
  }

  private async onCheckoutCompleted(event: CheckoutCompletedEvent, product: Product, account: BillingAccount) {
    account.customerId = event.customerId ?? account.customerId

    if (product.interval === 'lifetime') {
      account.subscription = { productId: product.id, status: 'lifetime', currentPeriodEnd: null, cancelAtPeriodEnd: false }
    }
    await this.accounts.save(account)

    if (isSubscription(product)) return

    await this.credits.grant({
      userId: event.userId,
      amount: product.credits,
      reason: product.kind === 'pack' ? 'pack' : 'subscription',
      description: product.name,
      idempotencyKey: event.eventId,
    })
  }

  private async onInvoicePaid(event: InvoicePaidEvent, product: Product) {
    await this.credits.grant({
      userId: event.userId,
      amount: product.credits,
      reason: 'subscription',
      description: product.name,
      idempotencyKey: event.invoiceId,
    })
  }

  private async onSubscriptionChanged(event: SubscriptionChangedEvent, product: Product, account: BillingAccount) {
    const hasLifetimePlan = account.subscription?.status === 'lifetime'
    if (hasLifetimePlan) return

    account.subscription = {
      productId: product.id,
      status: event.status,
      currentPeriodEnd: event.currentPeriodEnd,
      cancelAtPeriodEnd: event.cancelAtPeriodEnd,
    }
    await this.accounts.save(account)
  }
}
