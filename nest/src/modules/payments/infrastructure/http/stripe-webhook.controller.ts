import { BadRequestException, Controller, Headers, HttpCode, Post, type RawBodyRequest, Req } from '@nestjs/common'
import { SkipThrottle } from '@nestjs/throttler'
import type { Request } from 'express'
import { HandlePaymentEvent } from '@/modules/payments/application/handle-payment-event'
import { env } from '@/shared/infrastructure/config/env'
import { Public } from '@/shared/infrastructure/http/auth.decorators'
import { stripe } from '@/modules/payments/infrastructure/stripe/stripe.client'
import { toPaymentEvent } from '@/modules/payments/infrastructure/stripe/stripe-event.mapper'

@Public()
@SkipThrottle()
@Controller('webhooks/stripe')
export class StripeWebhookController {
  constructor(private readonly handlePaymentEvent: HandlePaymentEvent) {}

  @Post()
  @HttpCode(200)
  async handle(@Req() request: RawBodyRequest<Request>, @Headers('stripe-signature') signature?: string) {
    const stripeEvent = verifyStripeEvent(request.rawBody, signature)

    const paymentEvent = toPaymentEvent(stripeEvent)
    if (paymentEvent) await this.handlePaymentEvent.execute(paymentEvent)

    return { received: true }
  }
}

function verifyStripeEvent(rawBody: Buffer | undefined, signature: string | undefined) {
  if (!rawBody || !signature) throw new BadRequestException('Missing webhook signature')

  try {
    return stripe.webhooks.constructEvent(rawBody, signature, env.STRIPE_WEBHOOK_SECRET)
  } catch {
    throw new BadRequestException('Invalid webhook signature')
  }
}
