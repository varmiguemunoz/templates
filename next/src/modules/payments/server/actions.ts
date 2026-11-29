'use server'

import { redirect } from 'next/navigation'
import { z } from 'zod'
import { requireUserId } from '@/modules/auth/server/session'
import { localePath, toLocale } from '@/modules/core/lib/i18n'
import { CheckoutRejectedError, type CheckoutProblem, createBillingPortalUrl, createCheckoutUrl } from '@/modules/payments/server/checkout'

export type PaymentActionResult = { problem: CheckoutProblem | 'stripe_unavailable' | 'no_billing_account' }

const checkoutInputSchema = z.object({ productId: z.string().min(1), locale: z.string() })

export async function startCheckout(productId: string, locale: string): Promise<PaymentActionResult> {
  const input = checkoutInputSchema.parse({ productId, locale })
  const userId = await requireUserId()
  const appPath = localePath(toLocale(input.locale), '/')

  let checkoutUrl: string
  try {
    checkoutUrl = await createCheckoutUrl({ userId, productId: input.productId, appPath })
  } catch (error) {
    if (error instanceof CheckoutRejectedError) return { problem: error.problem }
    console.error('Checkout failed', error)
    return { problem: 'stripe_unavailable' }
  }

  redirect(checkoutUrl)
}

export async function openBillingPortal(locale: string): Promise<PaymentActionResult> {
  const userId = await requireUserId()
  const appPath = localePath(toLocale(locale), '/')

  let portalUrl: string | null
  try {
    portalUrl = await createBillingPortalUrl(userId, appPath)
  } catch (error) {
    console.error('Billing portal failed', error)
    return { problem: 'stripe_unavailable' }
  }

  if (!portalUrl) return { problem: 'no_billing_account' }
  redirect(portalUrl)
}
