import { Injectable } from '@nestjs/common'
import { InjectModel } from '@nestjs/mongoose'
import type { Model } from 'mongoose'
import type { CreditAccountRepository } from '@/modules/credits/domain/credit-account.repository'
import { CREDIT_ACCOUNT_MODEL, type CreditAccountDocument } from './credit.schemas'

@Injectable()
export class MongoCreditAccountRepository implements CreditAccountRepository {
  constructor(@InjectModel(CREDIT_ACCOUNT_MODEL) private readonly model: Model<CreditAccountDocument>) {}

  async findBalance(userId: string) {
    const account = await this.model.findById(userId).lean()
    return account ? account.balance : null
  }

  async createIfMissing(userId: string, initialBalance: number) {
    const account = await this.model
      .findByIdAndUpdate(userId, { $setOnInsert: { balance: initialBalance } }, { upsert: true, new: true })
      .lean()
    return account.balance
  }

  async add(userId: string, amount: number) {
    const account = await this.model.findByIdAndUpdate(userId, { $inc: { balance: amount } }, { new: true }).lean()
    return account ? account.balance : 0
  }

  async subtractIfEnough(userId: string, amount: number) {
    const accountWithEnoughCredits = { _id: userId, balance: { $gte: amount } }
    const account = await this.model.findOneAndUpdate(accountWithEnoughCredits, { $inc: { balance: -amount } }, { new: true }).lean()
    return account ? account.balance : null
  }
}
