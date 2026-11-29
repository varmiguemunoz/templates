from typing import Protocol

from app.modules.credits.domain.credit_transaction import CreditPage, NewCreditTransaction


class CreditLedger(Protocol):
    async def record_once(self, transaction: NewCreditTransaction) -> bool: ...

    async def list(self, user_id: str, cursor: str | None, limit: int) -> CreditPage: ...
