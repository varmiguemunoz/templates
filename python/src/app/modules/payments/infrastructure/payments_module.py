from dataclasses import dataclass
from typing import Any

from fastapi import APIRouter
from pymongo.asynchronous.database import AsyncDatabase

from app.modules.credits.application.grant_credits import GrantCredits
from app.modules.payments.application.create_checkout import CreateCheckout
from app.modules.payments.application.create_portal import CreatePortal
from app.modules.payments.application.get_subscription import GetSubscription
from app.modules.payments.application.handle_payment_event import HandlePaymentEvent
from app.modules.payments.application.list_catalog import ListCatalog
from app.modules.payments.infrastructure.catalog.stripe_product_catalog import StripeProductCatalog
from app.modules.payments.infrastructure.credits.credits_module_granter import CreditsModuleGranter
from app.modules.payments.infrastructure.http.payments_router import create_payments_router
from app.modules.payments.infrastructure.http.stripe_webhook_router import create_stripe_webhook_router
from app.modules.payments.infrastructure.persistence.mongo_billing_account_repository import MongoBillingAccountRepository
from app.modules.payments.infrastructure.stripe.stripe_payment_gateway import StripePaymentGateway


@dataclass(frozen=True)
class PaymentsModule:
    routers: list[APIRouter]


def create_payments_module(database: AsyncDatabase[dict[str, Any]], grant_credits: GrantCredits) -> PaymentsModule:
    catalog = StripeProductCatalog()
    accounts = MongoBillingAccountRepository(database)
    gateway = StripePaymentGateway()

    payments_router = create_payments_router(
        list_catalog=ListCatalog(catalog),
        get_subscription=GetSubscription(accounts),
        create_checkout=CreateCheckout(catalog, accounts, gateway),
        create_portal=CreatePortal(accounts, gateway),
    )
    webhook_router = create_stripe_webhook_router(HandlePaymentEvent(catalog, accounts, CreditsModuleGranter(grant_credits)))

    return PaymentsModule(routers=[payments_router, webhook_router])
