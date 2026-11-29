from app.modules.credits.application.ensure_credit_account import EnsureCreditAccount
from app.modules.credits.domain.credit_account_repository import CreditAccountRepository
from app.modules.credits.domain.credit_ledger import CreditLedger
from app.modules.credits.domain.credit_rules import assert_positive_credits, insufficient_credits_error
from app.modules.credits.domain.credit_transaction import NewCreditTransaction


class ConsumeCredits:
    def __init__(self, ensure_credit_account: EnsureCreditAccount, accounts: CreditAccountRepository, ledger: CreditLedger) -> None:
        self.ensure_credit_account = ensure_credit_account
        self.accounts = accounts
        self.ledger = ledger

    async def execute(self, user_id: str, amount: int, description: str) -> int:
        assert_positive_credits(amount)
        balance_before = await self.ensure_credit_account.execute(user_id)

        balance_after = await self.accounts.subtract_if_enough(user_id, amount)
        if balance_after is None:
            raise insufficient_credits_error(required=amount, balance=balance_before)

        usage = NewCreditTransaction(user_id=user_id, amount=-amount, reason="usage", description=description, idempotency_key=None)
        await self.ledger.record_once(usage)
        return balance_after
