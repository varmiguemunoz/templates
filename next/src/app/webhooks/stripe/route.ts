import type Stripe from 'stripe'
import { serverEnv } from '@/modules/core/server/env'
import { handlePaymentEvent } from '@/modules/payments/server/payment-events'
import { stripe } from '@/modules/payments/server/stripe'
import { toPaymentEvent } from '@/modules/payments/server/stripe-events'

export async function POST(request: Request) {
  const signature = request.headers.get('stripe-signature')
  const rawBody = await request.text()
  if (!signature || !rawBody) return Response.json({ message: 'Missing webhook signature' }, { status: 400 })

  let stripeEvent: Stripe.Event
  try {
    stripeEvent = stripe().webhooks.constructEvent(rawBody, signature, serverEnv().STRIPE_WEBHOOK_SECRET)
  } catch {
    return Response.json({ message: 'Invalid webhook signature' }, { status: 400 })
  }

  const paymentEvent = toPaymentEvent(stripeEvent)
  if (paymentEvent) await handlePaymentEvent(paymentEvent)

  return Response.json({ received: true })
}
