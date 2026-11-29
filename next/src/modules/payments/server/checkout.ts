import 'server-only'
import type Stripe from 'stripe'
import { serverEnv } from '@/modules/core/server/env'
import { findBillingAccount, hasActivePlan } from '@/modules/payments/server/billing'
import { findProduct, isSubscription, type PricedProduct } from '@/modules/payments/server/catalog'
import { stripe } from '@/modules/payments/server/stripe'

export type CheckoutProblem = 'product_not_found' | 'already_has_plan'

export class CheckoutRejectedError extends Error {
  constructor(readonly problem: CheckoutProblem) {
    super(problem)
  }
}

interface CheckoutRequest {
  userId: string
  productId: string
  appPath: string
}

export async function createCheckoutUrl({ userId, productId, appPath }: CheckoutRequest) {
  const product = await findProduct(productId)
  if (!product) throw new CheckoutRejectedError('product_not_found')

  const account = await findBillingAccount(userId)
  if (product.kind === 'plan' && hasActivePlan(account)) throw new CheckoutRejectedError('already_has_plan')

  const params = toCheckoutParams(product, userId, account?.customerId ?? null, appPath)
  const session = await stripe().checkout.sessions.create(params)
  if (!session.url) throw new Error('Stripe did not return a checkout URL')
  return session.url
}

export async function createBillingPortalUrl(userId: string, appPath: string) {
  const account = await findBillingAccount(userId)
  if (!account?.customerId) return null

  const session = await stripe().billingPortal.sessions.create({
    customer: account.customerId,
    return_url: `${serverEnv().APP_URL}${appPath}/billing`,
  })
  return session.url
}

function toCheckoutParams(product: PricedProduct, userId: string, customerId: string | null, appPath: string) {
  const appUrl = `${serverEnv().APP_URL}${appPath}`
  const metadata = { userId, productId: product.id }

  const sharedParams: Stripe.Checkout.SessionCreateParams = {
    line_items: [{ price: product.stripePriceId, quantity: 1 }],
    client_reference_id: userId,
    customer: customerId ?? undefined,
    metadata,
    success_url: `${appUrl}/billing/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${appUrl}/billing/cancel`,
  }

  if (isSubscription(product)) {
    return { ...sharedParams, mode: 'subscription', subscription_data: { metadata } } satisfies Stripe.Checkout.SessionCreateParams
  }

  if (customerId) {
    return { ...sharedParams, mode: 'payment' } satisfies Stripe.Checkout.SessionCreateParams
  }

  return { ...sharedParams, mode: 'payment', customer_creation: 'always' } satisfies Stripe.Checkout.SessionCreateParams
}
