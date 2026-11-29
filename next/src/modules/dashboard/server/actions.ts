'use server'

import { refresh } from 'next/cache'
import { requireUserId } from '@/modules/auth/server/session'
import { consumeCredits, InsufficientCreditsError } from '@/modules/credits/server/credits'
import { DEMO_ACTION_COST } from '@/modules/dashboard/lib/demo-action'

export type DemoActionResult =
  { status: 'done'; balance: number } | { status: 'insufficient_credits'; required: number; balance: number } | { status: 'failed' }

export async function runDemoAction(): Promise<DemoActionResult> {
  const userId = await requireUserId()

  try {
    const balance = await consumeCredits(userId, DEMO_ACTION_COST, 'Demo action')
    refresh()
    return { status: 'done', balance }
  } catch (error) {
    if (error instanceof InsufficientCreditsError) {
      refresh()
      return { status: 'insufficient_credits', required: error.required, balance: error.balance }
    }
    console.error('Demo action failed', error)
    return { status: 'failed' }
  }
}
