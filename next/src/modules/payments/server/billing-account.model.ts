import 'server-only'
import { type Model, model, models, Schema } from 'mongoose'
import type { SubscriptionStatus } from '@/modules/payments/lib/types'

export interface StoredSubscription {
  productId: string
  status: SubscriptionStatus
  currentPeriodEnd: Date | null
  cancelAtPeriodEnd: boolean
}

export interface BillingAccountDocument {
  _id: string
  customerId: string | null
  subscription: StoredSubscription | null
}

const subscriptionSchema = new Schema<StoredSubscription>(
  {
    productId: { type: String, required: true },
    status: { type: String, required: true },
    currentPeriodEnd: { type: Date, default: null },
    cancelAtPeriodEnd: { type: Boolean, default: false },
  },
  { _id: false },
)

const billingAccountSchema = new Schema<BillingAccountDocument>(
  {
    _id: { type: String, required: true },
    customerId: { type: String, default: null },
    subscription: { type: subscriptionSchema, default: null },
  },
  { versionKey: false },
)

export const BillingAccountModel =
  (models.BillingAccount as Model<BillingAccountDocument> | undefined) ??
  model<BillingAccountDocument>('BillingAccount', billingAccountSchema)
