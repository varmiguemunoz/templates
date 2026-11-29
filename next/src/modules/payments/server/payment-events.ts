import 'server-only'
import { grantCredits } from '@/modules/credits/server/credits'
import { findBillingAccount, saveBillingAccount } from '@/modules/payments/server/billing'
import { findProduct, isSubscription, type PricedProduct } from '@/modules/payments/server/catalog'
import type { PaymentEvent } from '@/modules/payments/server/stripe-events'

type EventOf<Type extends PaymentEvent['type']> = Extract<PaymentEvent, { type: Type }>

export async function handlePaymentEvent(event: PaymentEvent) {
  const product = await findProduct(event.productId)
  if (!product) return

  if (event.type === 'checkout_completed') await onCheckoutCompleted(event, product)
  if (event.type === 'invoice_paid') await onInvoicePaid(event, product)
  if (event.type === 'subscription_changed') await onSubscriptionChanged(event, product)
}

async function onCheckoutCompleted(event: EventOf<'checkout_completed'>, product: PricedProduct) {
  if (event.customerId) await saveBillingAccount(event.userId, { customerId: event.customerId })

  if (product.interval === 'lifetime') {
    const lifetimePlan = { productId: product.id, status: 'lifetime' as const, currentPeriodEnd: null, cancelAtPeriodEnd: false }
    await saveBillingAccount(event.userId, { subscription: lifetimePlan })
  }

  if (isSubscription(product)) return

  await grantCredits({
    userId: event.userId,
    amount: product.credits,
    reason: product.kind === 'pack' ? 'pack' : 'subscription',
    description: product.name,
    idempotencyKey: event.eventId,
  })
}

async function onInvoicePaid(event: EventOf<'invoice_paid'>, product: PricedProduct) {
  await grantCredits({
    userId: event.userId,
    amount: product.credits,
    reason: 'subscription',
    description: product.name,
    idempotencyKey: event.invoiceId,
  })
}

async function onSubscriptionChanged(event: EventOf<'subscription_changed'>, product: PricedProduct) {
  const account = await findBillingAccount(event.userId)
  const hasLifetimePlan = account?.subscription?.status === 'lifetime'
  if (hasLifetimePlan) return

  await saveBillingAccount(event.userId, {
    subscription: {
      productId: product.id,
      status: event.status,
      currentPeriodEnd: event.currentPeriodEnd,
      cancelAtPeriodEnd: event.cancelAtPeriodEnd,
    },
  })
}
