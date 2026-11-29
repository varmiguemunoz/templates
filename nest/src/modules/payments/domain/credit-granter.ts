export const CREDIT_GRANTER = Symbol('CreditGranter')

export interface CreditGrant {
  userId: string
  amount: number
  reason: 'subscription' | 'pack'
  description: string
  idempotencyKey: string
}

export interface CreditGranter {
  grant(grant: CreditGrant): Promise<void>
}
