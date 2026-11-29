import { Schema, type Types } from 'mongoose'
import type { CreditReason } from '@/modules/credits/domain/credit-transaction'

export const CREDIT_ACCOUNT_MODEL = 'CreditAccount'
export const CREDIT_TRANSACTION_MODEL = 'CreditTransaction'

export interface CreditAccountDocument {
  _id: string
  balance: number
}

export interface CreditTransactionDocument {
  _id: Types.ObjectId
  userId: string
  amount: number
  reason: CreditReason
  description: string
  idempotencyKey: string | null
  createdAt: Date
}

export const CreditAccountSchema = new Schema<CreditAccountDocument>(
  {
    _id: { type: String, required: true },
    balance: { type: Number, required: true, min: 0 },
  },
  { versionKey: false },
)

export const CreditTransactionSchema = new Schema<CreditTransactionDocument>(
  {
    userId: { type: String, required: true },
    amount: { type: Number, required: true },
    reason: { type: String, required: true },
    description: { type: String, required: true },
    idempotencyKey: { type: String, default: null },
    createdAt: { type: Date, default: Date.now },
  },
  { versionKey: false },
)

CreditTransactionSchema.index({ userId: 1, _id: -1 })
CreditTransactionSchema.index({ idempotencyKey: 1 }, { unique: true, partialFilterExpression: { idempotencyKey: { $type: 'string' } } })
