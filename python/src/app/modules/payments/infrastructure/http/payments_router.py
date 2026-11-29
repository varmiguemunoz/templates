from datetime import datetime
from typing import Annotated

from fastapi import APIRouter
from pydantic import Field

from app.modules.payments.application.create_checkout import CheckoutUrls, CreateCheckout
from app.modules.payments.application.create_portal import CreatePortal
from app.modules.payments.application.get_subscription import GetSubscription
from app.modules.payments.application.list_catalog import ListCatalog
from app.modules.payments.domain.billing_account import SubscriptionStatus
from app.modules.payments.domain.product import BillingInterval, Product, ProductKind
from app.shared.infrastructure.config import settings
from app.shared.infrastructure.http.api_model import ApiModel
from app.shared.infrastructure.http.authentication import CurrentUserId

CHECKOUT_URLS = CheckoutUrls(
    success_url=f"{settings.frontend_url}/billing/success?session_id={{CHECKOUT_SESSION_ID}}",
    cancel_url=f"{settings.frontend_url}/billing/cancel",
)

BILLING_PAGE_URL = f"{settings.frontend_url}/billing"


class PriceResponse(ApiModel):
    amount_in_cents: int
    currency: str


class ProductResponse(ApiModel):
    id: str
    kind: ProductKind
    name: str
    credits: int
    interval: BillingInterval | None
    price: PriceResponse


class CatalogResponse(ApiModel):
    plans: list[ProductResponse]
    packs: list[ProductResponse]


class SubscriptionResponse(ApiModel):
    product_id: str
    status: SubscriptionStatus
    current_period_end: datetime | None
    cancel_at_period_end: bool


class SubscriptionInfoResponse(ApiModel):
    subscription: SubscriptionResponse | None
    has_active_plan: bool
    can_manage_billing: bool


class CheckoutBody(ApiModel):
    product_id: Annotated[str, Field(min_length=1)]


class RedirectResponse(ApiModel):
    url: str


def create_payments_router(
    list_catalog: ListCatalog,
    get_subscription: GetSubscription,
    create_checkout: CreateCheckout,
    create_portal: CreatePortal,
) -> APIRouter:
    router = APIRouter(prefix="/payments")

    @router.get("/catalog")
    async def catalog() -> CatalogResponse:
        result = await list_catalog.execute()
        return CatalogResponse(
            plans=[to_product_response(plan) for plan in result.plans],
            packs=[to_product_response(pack) for pack in result.packs],
        )

    @router.get("/subscription")
    async def subscription(user_id: CurrentUserId) -> SubscriptionInfoResponse:
        info = await get_subscription.execute(user_id)
        current = info.subscription
        return SubscriptionInfoResponse(
            subscription=SubscriptionResponse(
                product_id=current.product_id,
                status=current.status,
                current_period_end=current.current_period_end,
                cancel_at_period_end=current.cancel_at_period_end,
            )
            if current
            else None,
            has_active_plan=info.has_active_plan,
            can_manage_billing=info.can_manage_billing,
        )

    @router.post("/checkout")
    async def checkout(user_id: CurrentUserId, body: CheckoutBody) -> RedirectResponse:
        return RedirectResponse(url=await create_checkout.execute(user_id, body.product_id, CHECKOUT_URLS))

    @router.post("/portal")
    async def portal(user_id: CurrentUserId) -> RedirectResponse:
        return RedirectResponse(url=await create_portal.execute(user_id, BILLING_PAGE_URL))

    return router


def to_product_response(product: Product) -> ProductResponse:
    return ProductResponse(
        id=product.id,
        kind=product.kind,
        name=product.name,
        credits=product.credits,
        interval=product.interval,
        price=PriceResponse(amount_in_cents=product.price.amount_in_cents, currency=product.price.currency),
    )
