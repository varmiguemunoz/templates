import type { SubscriptionStatus } from './billing-account'

export interface CheckoutCompletedEvent {
  type: 'checkout_completed'
  eventId: string
  userId: string
  productId: string
  customerId: string | null
}

export interface InvoicePaidEvent {
  type: 'invoice_paid'
  invoiceId: string
  userId: string
  productId: string
}

export interface SubscriptionChangedEvent {
  type: 'subscription_changed'
  userId: string
  productId: string
  status: Exclude<SubscriptionStatus, 'lifetime'>
  currentPeriodEnd: Date | null
  cancelAtPeriodEnd: boolean
}

export type PaymentEvent = CheckoutCompletedEvent | InvoicePaidEvent | SubscriptionChangedEvent
