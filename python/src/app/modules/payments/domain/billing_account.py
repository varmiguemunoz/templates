from dataclasses import dataclass
from datetime import datetime
from typing import Literal

SubscriptionStatus = Literal["active", "trialing", "past_due", "unpaid", "canceled", "incomplete", "lifetime"]

ACTIVE_STATUSES: tuple[SubscriptionStatus, ...] = ("active", "trialing", "lifetime")


@dataclass(frozen=True)
class Subscription:
    product_id: str
    status: SubscriptionStatus
    current_period_end: datetime | None
    cancel_at_period_end: bool


@dataclass
class BillingAccount:
    user_id: str
    customer_id: str | None
    subscription: Subscription | None


def has_active_plan(account: BillingAccount | None) -> bool:
    if account is None or account.subscription is None:
        return False
    return account.subscription.status in ACTIVE_STATUSES


def new_billing_account(user_id: str) -> BillingAccount:
    return BillingAccount(user_id=user_id, customer_id=None, subscription=None)
