import { Body, Controller, Get, Post } from '@nestjs/common'
import { z } from 'zod'
import { CreateCheckout } from '@/modules/payments/application/create-checkout'
import { CreatePortal } from '@/modules/payments/application/create-portal'
import { GetSubscription } from '@/modules/payments/application/get-subscription'
import { ListCatalog } from '@/modules/payments/application/list-catalog'
import { env } from '@/shared/infrastructure/config/env'
import { CurrentUserId, Public } from '@/shared/infrastructure/http/auth.decorators'

const checkoutBodySchema = z.object({ productId: z.string().min(1) })

type CheckoutBody = z.infer<typeof checkoutBodySchema>

const checkoutUrls = {
  successUrl: `${env.FRONTEND_URL}/billing/success?session_id={CHECKOUT_SESSION_ID}`,
  cancelUrl: `${env.FRONTEND_URL}/billing/cancel`,
}

const billingPageUrl = `${env.FRONTEND_URL}/billing`

@Controller('payments')
export class PaymentsController {
  constructor(
    private readonly listCatalog: ListCatalog,
    private readonly getSubscription: GetSubscription,
    private readonly createCheckout: CreateCheckout,
    private readonly createPortal: CreatePortal,
  ) {}

  @Public()
  @Get('catalog')
  catalog() {
    return this.listCatalog.execute()
  }

  @Get('subscription')
  subscription(@CurrentUserId() userId: string) {
    return this.getSubscription.execute(userId)
  }

  @Post('checkout')
  checkout(@CurrentUserId() userId: string, @Body({ schema: checkoutBodySchema }) body: CheckoutBody) {
    return this.createCheckout.execute(userId, body.productId, checkoutUrls)
  }

  @Post('portal')
  portal(@CurrentUserId() userId: string) {
    return this.createPortal.execute(userId, billingPageUrl)
  }
}
