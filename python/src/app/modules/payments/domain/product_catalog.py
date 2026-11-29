from typing import Protocol

from app.modules.payments.domain.product import Product


class ProductCatalog(Protocol):
    async def list(self) -> list[Product]: ...

    async def find(self, product_id: str) -> Product | None: ...
