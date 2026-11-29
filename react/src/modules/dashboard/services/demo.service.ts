import { z } from 'zod'
import { http } from '@/modules/core/lib/http'

const demoResultSchema = z.object({
  cost: z.number(),
  balance: z.number(),
  completedAt: z.string(),
})

export const demoService = {
  runAction: async () => {
    const response = await http.post('/demo/action')
    return demoResultSchema.parse(response.data)
  },
}
