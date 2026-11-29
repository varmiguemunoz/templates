import { z } from 'zod'
import { http } from '@/modules/core/lib/http'

const balanceSchema = z.object({ balance: z.number() })

const transactionSchema = z.object({
  id: z.string(),
  amount: z.number(),
  reason: z.enum(['signup', 'subscription', 'pack', 'usage']),
  description: z.string(),
  createdAt: z.string(),
})

const transactionPageSchema = z.object({
  items: z.array(transactionSchema),
  nextCursor: z.string().nullable(),
})

export type CreditTransaction = z.infer<typeof transactionSchema>

const PAGE_SIZE = 20

export const creditsService = {
  getBalance: async () => {
    const response = await http.get('/credits/balance')
    return balanceSchema.parse(response.data)
  },

  getTransactions: async (cursor?: string) => {
    const response = await http.get('/credits/transactions', { params: { cursor, limit: PAGE_SIZE } })
    return transactionPageSchema.parse(response.data)
  },
}
