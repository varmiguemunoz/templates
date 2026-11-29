'use server'

import { z } from 'zod'
import { requireUserId } from '@/modules/auth/server/session'
import { getTransactions } from '@/modules/credits/server/credits'

const cursorSchema = z.string().regex(/^[a-f\d]{24}$/i)

export async function loadMoreTransactions(cursor: string) {
  const userId = await requireUserId()
  return getTransactions(userId, cursorSchema.parse(cursor))
}
