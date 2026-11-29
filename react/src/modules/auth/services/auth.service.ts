import { z } from 'zod'
import { http } from '@/modules/core/lib/http'

const currentUserSchema = z.object({
  id: z.string(),
  email: z.string().nullable(),
  name: z.string().nullable(),
  imageUrl: z.string().nullable(),
  createdAt: z.string(),
})

export type CurrentUser = z.infer<typeof currentUserSchema>

export const authService = {
  getCurrentUser: async () => {
    const response = await http.get('/me')
    return currentUserSchema.parse(response.data)
  },
}
