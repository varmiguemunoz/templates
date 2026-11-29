export const CREDIT_ACCOUNT_REPOSITORY = Symbol('CreditAccountRepository')

export interface CreditAccountRepository {
  findBalance(userId: string): Promise<number | null>
  createIfMissing(userId: string, initialBalance: number): Promise<number>
  add(userId: string, amount: number): Promise<number>
  subtractIfEnough(userId: string, amount: number): Promise<number | null>
}
