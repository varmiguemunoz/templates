from typing import Any

from app.modules.payments.domain.payment_gateway import CheckoutRequest
from app.modules.payments.domain.product import is_subscription
from app.modules.payments.infrastructure.stripe.stripe_client import stripe_client


class StripePaymentGateway:
    async def create_checkout(self, request: CheckoutRequest) -> str:
        session = await stripe_client.v1.checkout.sessions.create_async(to_checkout_params(request))
        if not session.url:
            raise RuntimeError("Stripe did not return a checkout URL")
        return session.url

    async def create_portal(self, customer_id: str, return_url: str) -> str:
        session = await stripe_client.v1.billing_portal.sessions.create_async({"customer": customer_id, "return_url": return_url})
        return session.url


def to_checkout_params(request: CheckoutRequest) -> Any:
    metadata = {"userId": request.user_id, "productId": request.product.id}

    params: dict[str, Any] = {
        "line_items": [{"price": request.product.gateway_price_id, "quantity": 1}],
        "client_reference_id": request.user_id,
        "metadata": metadata,
        "success_url": request.success_url,
        "cancel_url": request.cancel_url,
    }
    if request.customer_id:
        params["customer"] = request.customer_id

    if is_subscription(request.product):
        return {**params, "mode": "subscription", "subscription_data": {"metadata": metadata}}

    if request.customer_id:
        return {**params, "mode": "payment"}

    return {**params, "mode": "payment", "customer_creation": "always"}
