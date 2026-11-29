export type SubscriptionStatus = 'active' | 'trialing' | 'past_due' | 'unpaid' | 'canceled' | 'incomplete' | 'lifetime'

export interface Subscription {
  productId: string
  status: SubscriptionStatus
  currentPeriodEnd: Date | null
  cancelAtPeriodEnd: boolean
}

export interface BillingAccount {
  userId: string
  customerId: string | null
  subscription: Subscription | null
}

const ACTIVE_STATUSES: SubscriptionStatus[] = ['active', 'trialing', 'lifetime']

export function hasActivePlan(account: BillingAccount | null) {
  if (!account?.subscription) return false
  return ACTIVE_STATUSES.includes(account.subscription.status)
}

export function newBillingAccount(userId: string): BillingAccount {
  return { userId, customerId: null, subscription: null }
}
