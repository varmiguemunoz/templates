from dataclasses import dataclass

from app.modules.payments.domain.billing_account import Subscription, has_active_plan
from app.modules.payments.domain.billing_account_repository import BillingAccountRepository


@dataclass(frozen=True)
class SubscriptionInfo:
    subscription: Subscription | None
    has_active_plan: bool
    can_manage_billing: bool


class GetSubscription:
    def __init__(self, accounts: BillingAccountRepository) -> None:
        self.accounts = accounts

    async def execute(self, user_id: str) -> SubscriptionInfo:
        account = await self.accounts.find_by_user_id(user_id)

        return SubscriptionInfo(
            subscription=account.subscription if account else None,
            has_active_plan=has_active_plan(account),
            can_manage_billing=bool(account and account.customer_id),
        )
