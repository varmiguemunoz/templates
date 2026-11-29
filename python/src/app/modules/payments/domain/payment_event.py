from dataclasses import dataclass
from datetime import datetime

from app.modules.payments.domain.billing_account import SubscriptionStatus


@dataclass(frozen=True)
class CheckoutCompleted:
    event_id: str
    user_id: str
    product_id: str
    customer_id: str | None


@dataclass(frozen=True)
class InvoicePaid:
    invoice_id: str
    user_id: str
    product_id: str


@dataclass(frozen=True)
class SubscriptionChanged:
    user_id: str
    product_id: str
    status: SubscriptionStatus
    current_period_end: datetime | None
    cancel_at_period_end: bool


PaymentEvent = CheckoutCompleted | InvoicePaid | SubscriptionChanged
