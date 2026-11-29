from dataclasses import dataclass

from app.modules.payments.domain.billing_account import has_active_plan
from app.modules.payments.domain.billing_account_repository import BillingAccountRepository
from app.modules.payments.domain.payment_gateway import CheckoutRequest, PaymentGateway
from app.modules.payments.domain.product_catalog import ProductCatalog
from app.shared.domain.domain_error import DomainError


@dataclass(frozen=True)
class CheckoutUrls:
    success_url: str
    cancel_url: str


class CreateCheckout:
    def __init__(self, catalog: ProductCatalog, accounts: BillingAccountRepository, gateway: PaymentGateway) -> None:
        self.catalog = catalog
        self.accounts = accounts
        self.gateway = gateway

    async def execute(self, user_id: str, product_id: str, urls: CheckoutUrls) -> str:
        product = await self.catalog.find(product_id)
        if product is None:
            raise DomainError("NOT_FOUND", "Product not found", {"productId": product_id})

        account = await self.accounts.find_by_user_id(user_id)
        if product.kind == "plan" and has_active_plan(account):
            raise DomainError("CONFLICT", "You already have an active plan; change it from billing")

        checkout_request = CheckoutRequest(
            product=product,
            user_id=user_id,
            customer_id=account.customer_id if account else None,
            success_url=urls.success_url,
            cancel_url=urls.cancel_url,
        )
        return await self.gateway.create_checkout(checkout_request)
