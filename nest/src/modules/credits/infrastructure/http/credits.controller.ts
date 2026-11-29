import { Controller, Get, Query } from '@nestjs/common'
import { z } from 'zod'
import { GetBalance } from '@/modules/credits/application/get-balance'
import { ListTransactions } from '@/modules/credits/application/list-transactions'
import { CurrentUserId } from '@/shared/infrastructure/http/auth.decorators'

const MONGO_ID_PATTERN = /^[a-f\d]{24}$/i

const transactionsQuerySchema = z.object({
  cursor: z.string().regex(MONGO_ID_PATTERN).optional(),
  limit: z.coerce.number().int().min(1).max(100).default(20),
})

type TransactionsQuery = z.infer<typeof transactionsQuerySchema>

@Controller('credits')
export class CreditsController {
  constructor(
    private readonly getBalance: GetBalance,
    private readonly listTransactions: ListTransactions,
  ) {}

  @Get('balance')
  balance(@CurrentUserId() userId: string) {
    return this.getBalance.execute(userId)
  }

  @Get('transactions')
  transactions(@CurrentUserId() userId: string, @Query({ schema: transactionsQuerySchema }) query: TransactionsQuery) {
    return this.listTransactions.execute(userId, query)
  }
}
