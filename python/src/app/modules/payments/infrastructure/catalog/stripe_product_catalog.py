import logging
import time

from stripe import Price as StripePrice

from app.modules.payments.domain.product import Price, Product
from app.modules.payments.infrastructure.catalog.catalog_file import PackEntry, PlanEntry, read_catalog_file
from app.modules.payments.infrastructure.stripe.stripe_client import stripe_client

FIVE_MINUTES = 5 * 60

logger = logging.getLogger(__name__)


class StripeProductCatalog:
    def __init__(self) -> None:
        self.entries = read_catalog_file()
        self.cached_products: list[Product] = []
        self.cache_expires_at = 0.0

    async def list(self) -> list[Product]:
        if time.monotonic() < self.cache_expires_at:
            return self.cached_products

        self.cached_products = await self.load_products_with_stripe_prices()
        self.cache_expires_at = time.monotonic() + FIVE_MINUTES
        return self.cached_products

    async def find(self, product_id: str) -> Product | None:
        products = await self.list()
        return next((product for product in products if product.id == product_id), None)

    async def load_products_with_stripe_prices(self) -> list[Product]:
        lookup_keys = [entry.lookup_key for entry in self.entries]
        prices = await stripe_client.v1.prices.list_async({"lookup_keys": lookup_keys, "active": True, "limit": 100})
        price_by_lookup_key = {price.lookup_key: price for price in prices.data}

        products: list[Product] = []
        for entry in self.entries:
            price = price_by_lookup_key.get(entry.lookup_key)
            if price:
                products.append(to_product(entry, price))
            else:
                logger.warning('No active Stripe price with lookup key "%s"', entry.lookup_key)
        return products


def to_product(entry: PlanEntry | PackEntry, price: StripePrice) -> Product:
    return Product(
        id=entry.id,
        kind=entry.kind,
        name=entry.name,
        credits=entry.credits,
        interval=entry.interval if isinstance(entry, PlanEntry) else None,
        price=Price(amount_in_cents=price.unit_amount or 0, currency=price.currency),
        gateway_price_id=price.id,
    )
