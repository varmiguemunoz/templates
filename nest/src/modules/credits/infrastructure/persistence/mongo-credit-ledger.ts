import { Injectable, type OnModuleInit } from '@nestjs/common'
import { InjectModel } from '@nestjs/mongoose'
import { type Model, mongo, Types } from 'mongoose'
import type { CreditLedger } from '@/modules/credits/domain/credit-ledger'
import type { CreditTransaction, NewCreditTransaction } from '@/modules/credits/domain/credit-transaction'
import { CREDIT_TRANSACTION_MODEL, type CreditTransactionDocument } from './credit.schemas'

const DUPLICATE_KEY_ERROR = 11000

@Injectable()
export class MongoCreditLedger implements CreditLedger, OnModuleInit {
  constructor(@InjectModel(CREDIT_TRANSACTION_MODEL) private readonly model: Model<CreditTransactionDocument>) {}

  async onModuleInit() {
    await this.model.init()
  }

  async recordOnce(transaction: NewCreditTransaction) {
    try {
      await this.model.create(transaction)
      return { wasRecorded: true }
    } catch (error) {
      if (isDuplicateKeyError(error)) return { wasRecorded: false }
      throw error
    }
  }

  async list(userId: string, { cursor, limit }: { cursor?: string; limit: number }) {
    const filter = cursor ? { userId, _id: { $lt: new Types.ObjectId(cursor) } } : { userId }
    const documents = await this.model
      .find(filter)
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
}

function isDuplicateKeyError(error: unknown) {
  return error instanceof mongo.MongoServerError && error.code === DUPLICATE_KEY_ERROR
}

function toCreditTransaction(document: CreditTransactionDocument): CreditTransaction {
  const { _id, ...fields } = document
  return { id: _id.toHexString(), ...fields }
}
