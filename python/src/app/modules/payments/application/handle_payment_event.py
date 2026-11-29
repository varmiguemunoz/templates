from app.modules.payments.domain.billing_account import BillingAccount, Subscription, new_billing_account
from app.modules.payments.domain.billing_account_repository import BillingAccountRepository
from app.modules.payments.domain.credit_granter import CreditGrant, CreditGranter
from app.modules.payments.domain.payment_event import CheckoutCompleted, InvoicePaid, PaymentEvent, SubscriptionChanged
from app.modules.payments.domain.product import Product, is_subscription
from app.modules.payments.domain.product_catalog import ProductCatalog


class HandlePaymentEvent:
    def __init__(self, catalog: ProductCatalog, accounts: BillingAccountRepository, credits: CreditGranter) -> None:
        self.catalog = catalog
        self.accounts = accounts
        self.credits = credits

    async def execute(self, event: PaymentEvent) -> None:
        product = await self.catalog.find(event.product_id)
        if product is None:
            return

        account = await self.accounts.find_by_user_id(event.user_id) or new_billing_account(event.user_id)

        match event:
            case CheckoutCompleted():
                await self.on_checkout_completed(event, product, account)
            case InvoicePaid():
                await self.on_invoice_paid(event, product)
            case SubscriptionChanged():
                await self.on_subscription_changed(event, product, account)

    async def on_checkout_completed(self, event: CheckoutCompleted, product: Product, account: BillingAccount) -> None:
        account.customer_id = event.customer_id or account.customer_id

        if product.interval == "lifetime":
            account.subscription = Subscription(
                product_id=product.id,
                status="lifetime",
                current_period_end=None,
                cancel_at_period_end=False,
            )
        await self.accounts.save(account)

        if is_subscription(product):
            return

        await self.credits.grant(
            CreditGrant(
                user_id=event.user_id,
                amount=product.credits,
                reason="pack" if product.kind == "pack" else "subscription",
                description=product.name,
                idempotency_key=event.event_id,
            )
        )

    async def on_invoice_paid(self, event: InvoicePaid, product: Product) -> None:
        await self.credits.grant(
            CreditGrant(
                user_id=event.user_id,
                amount=product.credits,
                reason="subscription",
                description=product.name,
                idempotency_key=event.invoice_id,
            )
        )

    async def on_subscription_changed(self, event: SubscriptionChanged, product: Product, account: BillingAccount) -> None:
        has_lifetime_plan = account.subscription is not None and account.subscription.status == "lifetime"
        if has_lifetime_plan:
            return

        account.subscription = Subscription(
            product_id=product.id,
            status=event.status,
            current_period_end=event.current_period_end,
            cancel_at_period_end=event.cancel_at_period_end,
        )
        await self.accounts.save(account)
