import 'server-only'
import { type Model, model, models, Schema, type Types } from 'mongoose'

export type CreditReason = 'signup' | 'subscription' | 'pack' | 'usage'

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

const creditAccountSchema = new Schema<CreditAccountDocument>(
  {
    _id: { type: String, required: true },
    balance: { type: Number, required: true, min: 0 },
  },
  { versionKey: false },
)

const creditTransactionSchema = new Schema<CreditTransactionDocument>(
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

creditTransactionSchema.index({ userId: 1, _id: -1 })
creditTransactionSchema.index({ idempotencyKey: 1 }, { unique: true, partialFilterExpression: { idempotencyKey: { $type: 'string' } } })

export const CreditAccountModel =
  (models.CreditAccount as Model<CreditAccountDocument> | undefined) ?? model<CreditAccountDocument>('CreditAccount', creditAccountSchema)

export const CreditTransactionModel =
  (models.CreditTransaction as Model<CreditTransactionDocument> | undefined) ??
  model<CreditTransactionDocument>('CreditTransaction', creditTransactionSchema)
