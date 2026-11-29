from dataclasses import dataclass
from typing import Literal

ProductKind = Literal["plan", "pack"]
BillingInterval = Literal["month", "year", "lifetime"]


@dataclass(frozen=True)
class Price:
    amount_in_cents: int
    currency: str


@dataclass(frozen=True)
class Product:
    id: str
    kind: ProductKind
    name: str
    credits: int
    interval: BillingInterval | None
    price: Price
    gateway_price_id: str


def is_subscription(product: Product) -> bool:
    return product.kind == "plan" and product.interval != "lifetime"
