import type Stripe from 'stripe'
import type {
  CheckoutCompletedEvent,
  InvoicePaidEvent,
  PaymentEvent,
  SubscriptionChangedEvent,
} from '@/modules/payments/domain/payment-event'

type ChangedStatus = SubscriptionChangedEvent['status']

const STATUS_BY_STRIPE_STATUS: Record<string, ChangedStatus> = {
  active: 'active',
  trialing: 'trialing',
  past_due: 'past_due',
  unpaid: 'unpaid',
  paused: 'unpaid',
  canceled: 'canceled',
  incomplete: 'incomplete',
  incomplete_expired: 'canceled',
}

export function toPaymentEvent(event: Stripe.Event): PaymentEvent | null {
  switch (event.type) {
    case 'checkout.session.completed':
      return fromCheckoutSession(event.id, event.data.object)
    case 'invoice.paid':
      return fromInvoice(event.data.object)
    case 'customer.subscription.created':
    case 'customer.subscription.updated':
    case 'customer.subscription.deleted':
      return fromSubscription(event.data.object)
    default:
      return null
  }
}

function fromCheckoutSession(eventId: string, session: Stripe.Checkout.Session): CheckoutCompletedEvent | null {
  const userId = session.metadata?.userId
  const productId = session.metadata?.productId
  if (!userId || !productId) return null
  if (session.payment_status === 'unpaid') return null

  return { type: 'checkout_completed', eventId, userId, productId, customerId: idOf(session.customer) }
}

function fromInvoice(invoice: Stripe.Invoice): InvoicePaidEvent | null {
  const metadata = invoice.parent?.subscription_details?.metadata
  if (!invoice.id || !metadata?.userId || !metadata.productId) return null

  return { type: 'invoice_paid', invoiceId: invoice.id, userId: metadata.userId, productId: metadata.productId }
}

function fromSubscription(subscription: Stripe.Subscription): SubscriptionChangedEvent | null {
  const { userId, productId } = subscription.metadata
  if (!userId || !productId) return null

  const periodEndInSeconds = subscription.items.data[0]?.current_period_end
  return {
    type: 'subscription_changed',
    userId,
    productId,
    status: STATUS_BY_STRIPE_STATUS[subscription.status] ?? 'incomplete',
    currentPeriodEnd: periodEndInSeconds ? new Date(periodEndInSeconds * 1000) : null,
    cancelAtPeriodEnd: subscription.cancel_at_period_end,
  }
}

function idOf(value: string | { id: string } | null) {
  if (value === null) return null
  return typeof value === 'string' ? value : value.id
}
