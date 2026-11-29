from dataclasses import dataclass
from typing import Protocol

from app.modules.payments.domain.product import Product


@dataclass(frozen=True)
class CheckoutRequest:
    product: Product
    user_id: str
    customer_id: str | None
    success_url: str
    cancel_url: str


class PaymentGateway(Protocol):
    async def create_checkout(self, request: CheckoutRequest) -> str: ...

    async def create_portal(self, customer_id: str, return_url: str) -> str: ...
