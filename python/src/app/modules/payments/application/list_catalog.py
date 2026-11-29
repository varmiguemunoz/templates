from dataclasses import dataclass

from app.modules.payments.domain.product import Product
from app.modules.payments.domain.product_catalog import ProductCatalog


@dataclass(frozen=True)
class Catalog:
    plans: list[Product]
    packs: list[Product]


class ListCatalog:
    def __init__(self, catalog: ProductCatalog) -> None:
        self.catalog = catalog

    async def execute(self) -> Catalog:
        products = await self.catalog.list()
        return Catalog(
            plans=[product for product in products if product.kind == "plan"],
            packs=[product for product in products if product.kind == "pack"],
        )
