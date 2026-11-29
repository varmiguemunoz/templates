import { Injectable } from '@nestjs/common'
import type Stripe from 'stripe'
import type { CheckoutRequest, PaymentGateway } from '@/modules/payments/domain/payment-gateway'
import { isSubscription } from '@/modules/payments/domain/product'
import { stripe } from './stripe.client'

@Injectable()
export class StripePaymentGateway implements PaymentGateway {
  async createCheckout(request: CheckoutRequest) {
    const session = await stripe.checkout.sessions.create(toCheckoutParams(request))
    if (!session.url) throw new Error('Stripe did not return a checkout URL')
    return { url: session.url }
  }

  async createPortal(customerId: string, returnUrl: string) {
    const session = await stripe.billingPortal.sessions.create({ customer: customerId, return_url: returnUrl })
    return { url: session.url }
  }
}

function toCheckoutParams(request: CheckoutRequest): Stripe.Checkout.SessionCreateParams {
  const { product, userId, customerId } = request
  const metadata = { userId, productId: product.id }

  const sharedParams = {
    line_items: [{ price: product.gatewayPriceId, quantity: 1 }],
    client_reference_id: userId,
    customer: customerId ?? undefined,
    metadata,
    success_url: request.successUrl,
    cancel_url: request.cancelUrl,
  }

  if (isSubscription(product)) {
    return { ...sharedParams, mode: 'subscription', subscription_data: { metadata } }
  }

  if (customerId) {
    return { ...sharedParams, mode: 'payment' }
  }

  return { ...sharedParams, mode: 'payment', customer_creation: 'always' }
}
