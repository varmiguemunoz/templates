from app.modules.credits.domain.credit_ledger import CreditLedger
from app.modules.credits.domain.credit_transaction import CreditPage


class ListTransactions:
    def __init__(self, ledger: CreditLedger) -> None:
        self.ledger = ledger

    async def execute(self, user_id: str, cursor: str | None, limit: int) -> CreditPage:
        return await self.ledger.list(user_id, cursor, limit)
