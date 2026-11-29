export type ProductKind = 'plan' | 'pack'
export type BillingInterval = 'month' | 'year' | 'lifetime'
export type SubscriptionStatus = 'active' | 'trialing' | 'past_due' | 'unpaid' | 'canceled' | 'incomplete' | 'lifetime'

export interface Price {
  amountInCents: number
  currency: string
}

export interface Product {
  id: string
  kind: ProductKind
  name: string
  credits: number
  interval: BillingInterval | null
  price: Price
}

export interface Catalog {
  plans: Product[]
  packs: Product[]
}

export interface Subscription {
  productId: string
  status: SubscriptionStatus
  currentPeriodEnd: string | null
  cancelAtPeriodEnd: boolean
}

export interface SubscriptionInfo {
  subscription: Subscription | null
  hasActivePlan: boolean
  canManageBilling: boolean
}
