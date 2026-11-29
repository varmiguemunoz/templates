import type { BillingAccount } from './billing-account'

export const BILLING_ACCOUNT_REPOSITORY = Symbol('BillingAccountRepository')

export interface BillingAccountRepository {
  findByUserId(userId: string): Promise<BillingAccount | null>
  save(account: BillingAccount): Promise<void>
}
