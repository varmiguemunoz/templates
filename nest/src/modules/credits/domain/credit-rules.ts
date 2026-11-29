import { DomainError } from '@/shared/domain/domain-error'

export function assertPositiveCredits(amount: number): void {
  const isPositiveInteger = Number.isInteger(amount) && amount > 0
  if (!isPositiveInteger) {
    throw new DomainError('INVALID', 'Credit amount must be a positive integer', { amount })
  }
}

export function insufficientCreditsError(required: number, balance: number): DomainError {
  return new DomainError('INSUFFICIENT_CREDITS', 'Not enough credits', { required, balance })
}
