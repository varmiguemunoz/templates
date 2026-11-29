from datetime import UTC, datetime
from typing import Any

from app.modules.payments.domain.billing_account import SubscriptionStatus
from app.modules.payments.domain.payment_event import CheckoutCompleted, InvoicePaid, PaymentEvent, SubscriptionChanged

STATUS_BY_STRIPE_STATUS: dict[str, SubscriptionStatus] = {
    "active": "active",
    "trialing": "trialing",
    "past_due": "past_due",
    "unpaid": "unpaid",
    "paused": "unpaid",
    "canceled": "canceled",
    "incomplete": "incomplete",
    "incomplete_expired": "canceled",
}

SUBSCRIPTION_EVENTS = ("customer.subscription.created", "customer.subscription.updated", "customer.subscription.deleted")


def to_payment_event(event: dict[str, Any]) -> PaymentEvent | None:
    stripe_object = event["data"]["object"]

    if event["type"] == "checkout.session.completed":
        return from_checkout_session(event["id"], stripe_object)
    if event["type"] == "invoice.paid":
        return from_invoice(stripe_object)
    if event["type"] in SUBSCRIPTION_EVENTS:
        return from_subscription(stripe_object)
    return None


def from_checkout_session(event_id: str, session: dict[str, Any]) -> CheckoutCompleted | None:
    metadata = session.get("metadata") or {}
    user_id = metadata.get("userId")
    product_id = metadata.get("productId")
    if not user_id or not product_id:
        return None
    if session.get("payment_status") == "unpaid":
        return None

    return CheckoutCompleted(event_id=event_id, user_id=user_id, product_id=product_id, customer_id=id_of(session.get("customer")))


def from_invoice(invoice: dict[str, Any]) -> InvoicePaid | None:
    parent = invoice.get("parent") or {}
    subscription_details = parent.get("subscription_details") or {}
    metadata = subscription_details.get("metadata") or {}
    if not invoice.get("id") or not metadata.get("userId") or not metadata.get("productId"):
        return None

    return InvoicePaid(invoice_id=invoice["id"], user_id=metadata["userId"], product_id=metadata["productId"])


def from_subscription(subscription: dict[str, Any]) -> SubscriptionChanged | None:
    metadata = subscription.get("metadata") or {}
    user_id = metadata.get("userId")
    product_id = metadata.get("productId")
    if not user_id or not product_id:
        return None

    items = (subscription.get("items") or {}).get("data") or []
    period_end_in_seconds = items[0].get("current_period_end") if items else None

    return SubscriptionChanged(
        user_id=user_id,
        product_id=product_id,
        status=STATUS_BY_STRIPE_STATUS.get(subscription.get("status", ""), "incomplete"),
        current_period_end=datetime.fromtimestamp(period_end_in_seconds, UTC) if period_end_in_seconds else None,
        cancel_at_period_end=bool(subscription.get("cancel_at_period_end")),
    )


def id_of(value: str | dict[str, Any] | None) -> str | None:
    if value is None:
        return None
    return value if isinstance(value, str) else value["id"]
