from typing import Protocol

from app.modules.payments.domain.billing_account import BillingAccount


class BillingAccountRepository(Protocol):
    async def find_by_user_id(self, user_id: str) -> BillingAccount | None: ...

    async def save(self, account: BillingAccount) -> None: ...
