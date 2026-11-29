import 'server-only'
import { connectToDatabase } from '@/modules/core/server/database'
import type { SubscriptionInfo, SubscriptionStatus } from '@/modules/payments/lib/types'
import { type BillingAccountDocument, BillingAccountModel, type StoredSubscription } from '@/modules/payments/server/billing-account.model'

const ACTIVE_STATUSES: SubscriptionStatus[] = ['active', 'trialing', 'lifetime']

export async function findBillingAccount(userId: string) {
  await connectToDatabase()
  return BillingAccountModel.findById(userId).lean()
}

export async function saveBillingAccount(userId: string, changes: { customerId?: string | null; subscription?: StoredSubscription }) {
  await connectToDatabase()
  await BillingAccountModel.updateOne({ _id: userId }, { $set: changes }, { upsert: true })
}

export function hasActivePlan(account: BillingAccountDocument | null) {
  if (!account?.subscription) return false
  return ACTIVE_STATUSES.includes(account.subscription.status)
}

export async function getSubscriptionInfo(userId: string): Promise<SubscriptionInfo> {
  const account = await findBillingAccount(userId)
  const subscription = account?.subscription

  return {
    subscription: subscription
      ? {
          productId: subscription.productId,
          status: subscription.status,
          currentPeriodEnd: subscription.currentPeriodEnd?.toISOString() ?? null,
          cancelAtPeriodEnd: subscription.cancelAtPeriodEnd,
        }
      : null,
    hasActivePlan: hasActivePlan(account),
    canManageBilling: Boolean(account?.customerId),
  }
}
