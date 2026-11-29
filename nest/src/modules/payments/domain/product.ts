export type ProductKind = 'plan' | 'pack'
export type BillingInterval = 'month' | 'year' | 'lifetime'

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
  gatewayPriceId: string
}

export function isSubscription(product: Product) {
  return product.kind === 'plan' && product.interval !== 'lifetime'
}
