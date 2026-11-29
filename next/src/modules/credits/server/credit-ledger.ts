import 'server-only'
import { mongo, Types } from 'mongoose'
import { type CreditReason, type CreditTransactionDocument, CreditTransactionModel } from '@/modules/credits/server/credit.models'

const DUPLICATE_KEY_ERROR = 11000

export interface NewCreditTransaction {
  userId: string
  amount: number
  reason: CreditReason
  description: string
  idempotencyKey: string | null
}

export interface CreditTransaction {
  id: string
  amount: number
  reason: CreditReason
  description: string
  createdAt: string
}

export interface CreditPage {
  items: CreditTransaction[]
  nextCursor: string | null
}

export async function recordOnce(transaction: NewCreditTransaction) {
  await CreditTransactionModel.init()

  try {
    await CreditTransactionModel.create(transaction)
    return { wasRecorded: true }
  } catch (error) {
    if (isDuplicateKeyError(error)) return { wasRecorded: false }
    throw error
  }
}

export async function listTransactions(userId: string, cursor: string | null, limit: number): Promise<CreditPage> {
  const filter = cursor ? { userId, _id: { $lt: new Types.ObjectId(cursor) } } : { userId }
  const documents = await CreditTransactionModel.find(filter)
    .sort({ _id: -1 })
    .limit(limit + 1)
    .lean()

  const hasMore = documents.length > limit
  const page = documents.slice(0, limit)
  const lastItem = page.at(-1)

  return {
    items: page.map(toCreditTransaction),
    nextCursor: hasMore && lastItem ? lastItem._id.toHexString() : null,
  }
}

function isDuplicateKeyError(error: unknown) {
  return error instanceof mongo.MongoServerError && error.code === DUPLICATE_KEY_ERROR
}

function toCreditTransaction(document: CreditTransactionDocument): CreditTransaction {
  return {
    id: document._id.toHexString(),
    amount: document.amount,
    reason: document.reason,
    description: document.description,
    createdAt: document.createdAt.toISOString(),
  }
}
