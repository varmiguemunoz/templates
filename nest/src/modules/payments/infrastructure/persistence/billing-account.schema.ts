import { Schema } from 'mongoose'
import type { Subscription } from '@/modules/payments/domain/billing-account'

export const BILLING_ACCOUNT_MODEL = 'BillingAccount'

export interface BillingAccountDocument {
  _id: string
  customerId: string | null
  subscription: Subscription | null
}

const SubscriptionSchema = new Schema<Subscription>(
  {
    productId: { type: String, required: true },
    status: { type: String, required: true },
    currentPeriodEnd: { type: Date, default: null },
    cancelAtPeriodEnd: { type: Boolean, default: false },
  },
  { _id: false },
)

export const BillingAccountSchema = new Schema<BillingAccountDocument>(
  {
    _id: { type: String, required: true },
    customerId: { type: String, default: null },
    subscription: { type: SubscriptionSchema, default: null },
  },
  { versionKey: false },
)
