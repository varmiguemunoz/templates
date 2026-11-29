export const CREDIT_SPENDER = Symbol('CreditSpender')

export interface CreditSpender {
  spend(userId: string, amount: number, description: string): Promise<number>
}
