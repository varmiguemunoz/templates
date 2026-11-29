import 'server-only'
import { connectToDatabase } from '@/modules/core/server/database'
import { serverEnv } from '@/modules/core/server/env'
import { CreditAccountModel } from '@/modules/credits/server/credit.models'
import { listTransactions, type NewCreditTransaction, recordOnce } from '@/modules/credits/server/credit-ledger'

export const TRANSACTIONS_PAGE_SIZE = 20

export class InsufficientCreditsError extends Error {
  constructor(
    readonly required: number,
    readonly balance: number,
  ) {
    super('Not enough credits')
  }
}

export async function getBalance(userId: string) {
  await connectToDatabase()
  return ensureCreditAccount(userId)
}

export async function getTransactions(userId: string, cursor: string | null = null) {
  await connectToDatabase()
  return listTransactions(userId, cursor, TRANSACTIONS_PAGE_SIZE)
}

export async function grantCredits(grant: NewCreditTransaction & { idempotencyKey: string }) {
  assertPositiveCredits(grant.amount)
  await connectToDatabase()
  await ensureCreditAccount(grant.userId)

  const { wasRecorded } = await recordOnce(grant)
  if (!wasRecorded) return

  await CreditAccountModel.updateOne({ _id: grant.userId }, { $inc: { balance: grant.amount } })
}

export async function consumeCredits(userId: string, amount: number, description: string) {
  assertPositiveCredits(amount)
  await connectToDatabase()
  const balanceBefore = await ensureCreditAccount(userId)

  const accountWithEnoughCredits = { _id: userId, balance: { $gte: amount } }
  const account = await CreditAccountModel.findOneAndUpdate(
    accountWithEnoughCredits,
    { $inc: { balance: -amount } },
    { returnDocument: 'after' },
  ).lean()
  if (!account) throw new InsufficientCreditsError(amount, balanceBefore)

  await recordOnce({ userId, amount: -amount, reason: 'usage', description, idempotencyKey: null })
  return account.balance
}

async function ensureCreditAccount(userId: string) {
  const account = await CreditAccountModel.findById(userId).lean()
  if (account) return account.balance

  await recordWelcomeCredits(userId)
  const createdAccount = await CreditAccountModel.findByIdAndUpdate(
    userId,
    { $setOnInsert: { balance: serverEnv().FREE_CREDITS } },
    { upsert: true, returnDocument: 'after' },
  ).lean()
  return createdAccount?.balance ?? 0
}

async function recordWelcomeCredits(userId: string) {
  const welcomeCredits = serverEnv().FREE_CREDITS
  if (welcomeCredits === 0) return

  await recordOnce({
    userId,
    amount: welcomeCredits,
    reason: 'signup',
    description: 'Welcome credits',
    idempotencyKey: `signup:${userId}`,
  })
}

function assertPositiveCredits(amount: number) {
  const isPositiveInteger = Number.isInteger(amount) && amount > 0
  if (!isPositiveInteger) throw new Error(`Credit amount must be a positive integer, received ${amount}`)
}
