import { Injectable } from '@nestjs/common'
import { InjectModel } from '@nestjs/mongoose'
import type { Model } from 'mongoose'
import type { BillingAccount } from '@/modules/payments/domain/billing-account'
import type { BillingAccountRepository } from '@/modules/payments/domain/billing-account.repository'
import { BILLING_ACCOUNT_MODEL, type BillingAccountDocument } from './billing-account.schema'

@Injectable()
export class MongoBillingAccountRepository implements BillingAccountRepository {
  constructor(@InjectModel(BILLING_ACCOUNT_MODEL) private readonly model: Model<BillingAccountDocument>) {}

  async findByUserId(userId: string) {
    const doc = await this.model.findById(userId).lean()
    return doc ? { userId: doc._id, customerId: doc.customerId, subscription: doc.subscription } : null
  }

  async save({ userId, customerId, subscription }: BillingAccount) {
    await this.model.updateOne({ _id: userId }, { customerId, subscription }, { upsert: true })
  }
}
