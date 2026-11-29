import { Module } from '@nestjs/common'
import { MongooseModule } from '@nestjs/mongoose'
import { CreditsModule } from '@/modules/credits/infrastructure/credits.module'
import { CreateCheckout } from '@/modules/payments/application/create-checkout'
import { CreatePortal } from '@/modules/payments/application/create-portal'
import { GetSubscription } from '@/modules/payments/application/get-subscription'
import { HandlePaymentEvent } from '@/modules/payments/application/handle-payment-event'
import { ListCatalog } from '@/modules/payments/application/list-catalog'
import { BILLING_ACCOUNT_REPOSITORY, type BillingAccountRepository } from '@/modules/payments/domain/billing-account.repository'
import { CREDIT_GRANTER, type CreditGranter } from '@/modules/payments/domain/credit-granter'
import { PAYMENT_GATEWAY, type PaymentGateway } from '@/modules/payments/domain/payment-gateway'
import { PRODUCT_CATALOG, type ProductCatalog } from '@/modules/payments/domain/product-catalog'
import { StripeProductCatalog } from './catalog/stripe-product.catalog'
import { CreditsModuleGranter } from './credits/credits-module.granter'
import { PaymentsController } from './http/payments.controller'
import { StripeWebhookController } from './http/stripe-webhook.controller'
import { BILLING_ACCOUNT_MODEL, BillingAccountSchema } from './persistence/billing-account.schema'
import { MongoBillingAccountRepository } from './persistence/mongo-billing-account.repository'
import { StripePaymentGateway } from './stripe/stripe-payment.gateway'

@Module({
  imports: [CreditsModule, MongooseModule.forFeature([{ name: BILLING_ACCOUNT_MODEL, schema: BillingAccountSchema }])],
  controllers: [PaymentsController, StripeWebhookController],
  providers: [
    { provide: PRODUCT_CATALOG, useClass: StripeProductCatalog },
    { provide: BILLING_ACCOUNT_REPOSITORY, useClass: MongoBillingAccountRepository },
    { provide: PAYMENT_GATEWAY, useClass: StripePaymentGateway },
    { provide: CREDIT_GRANTER, useClass: CreditsModuleGranter },
    {
      provide: ListCatalog,
      inject: [PRODUCT_CATALOG],
      useFactory: (catalog: ProductCatalog) => new ListCatalog(catalog),
    },
    {
      provide: GetSubscription,
      inject: [BILLING_ACCOUNT_REPOSITORY],
      useFactory: (accounts: BillingAccountRepository) => new GetSubscription(accounts),
    },
    {
      provide: CreateCheckout,
      inject: [PRODUCT_CATALOG, BILLING_ACCOUNT_REPOSITORY, PAYMENT_GATEWAY],
      useFactory: (catalog: ProductCatalog, accounts: BillingAccountRepository, gateway: PaymentGateway) =>
        new CreateCheckout(catalog, accounts, gateway),
    },
    {
      provide: CreatePortal,
      inject: [BILLING_ACCOUNT_REPOSITORY, PAYMENT_GATEWAY],
      useFactory: (accounts: BillingAccountRepository, gateway: PaymentGateway) => new CreatePortal(accounts, gateway),
    },
    {
      provide: HandlePaymentEvent,
      inject: [PRODUCT_CATALOG, BILLING_ACCOUNT_REPOSITORY, CREDIT_GRANTER],
      useFactory: (catalog: ProductCatalog, accounts: BillingAccountRepository, credits: CreditGranter) =>
        new HandlePaymentEvent(catalog, accounts, credits),
    },
  ],
})
export class PaymentsModule {}
