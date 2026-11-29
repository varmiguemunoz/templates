from typing import Any

from pymongo.asynchronous.database import AsyncDatabase

from app.modules.payments.domain.billing_account import BillingAccount, Subscription


class MongoBillingAccountRepository:
    def __init__(self, database: AsyncDatabase[dict[str, Any]]) -> None:
        self.collection = database["billingaccounts"]

    async def find_by_user_id(self, user_id: str) -> BillingAccount | None:
        document = await self.collection.find_one({"_id": user_id})
        if document is None:
            return None

        return BillingAccount(
            user_id=document["_id"],
            customer_id=document.get("customerId"),
            subscription=to_subscription(document.get("subscription")),
        )

    async def save(self, account: BillingAccount) -> None:
        fields = {"customerId": account.customer_id, "subscription": to_subscription_document(account.subscription)}
        await self.collection.update_one({"_id": account.user_id}, {"$set": fields}, upsert=True)


def to_subscription(document: dict[str, Any] | None) -> Subscription | None:
    if document is None:
        return None

    return Subscription(
        product_id=document["productId"],
        status=document["status"],
        current_period_end=document.get("currentPeriodEnd"),
        cancel_at_period_end=document.get("cancelAtPeriodEnd", False),
    )


def to_subscription_document(subscription: Subscription | None) -> dict[str, Any] | None:
    if subscription is None:
        return None

    return {
        "productId": subscription.product_id,
        "status": subscription.status,
        "currentPeriodEnd": subscription.current_period_end,
        "cancelAtPeriodEnd": subscription.cancel_at_period_end,
    }
