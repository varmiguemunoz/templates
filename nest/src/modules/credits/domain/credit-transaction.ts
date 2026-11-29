export type CreditReason = 'signup' | 'subscription' | 'pack' | 'usage'

export interface CreditTransaction {
  id: string
  userId: string
  amount: number
  reason: CreditReason
  description: string
  idempotencyKey: string | null
  createdAt: Date
}

export type NewCreditTransaction = Omit<CreditTransaction, 'id' | 'createdAt'>
