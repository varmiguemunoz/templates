from app.modules.credits.domain.credit_account_repository import CreditAccountRepository
from app.modules.credits.domain.credit_ledger import CreditLedger
from app.modules.credits.domain.credit_transaction import NewCreditTransaction


class EnsureCreditAccount:
    def __init__(self, accounts: CreditAccountRepository, ledger: CreditLedger, welcome_credits: int) -> None:
        self.accounts = accounts
        self.ledger = ledger
        self.welcome_credits = welcome_credits

    async def execute(self, user_id: str) -> int:
        balance = await self.accounts.find_balance(user_id)
        if balance is not None:
            return balance

        await self.record_welcome_credits(user_id)
        return await self.accounts.create_if_missing(user_id, self.welcome_credits)

    async def record_welcome_credits(self, user_id: str) -> None:
        if self.welcome_credits == 0:
            return

        welcome_transaction = NewCreditTransaction(
            user_id=user_id,
            amount=self.welcome_credits,
            reason="signup",
            description="Welcome credits",
            idempotency_key=f"signup:{user_id}",
        )
        await self.ledger.record_once(welcome_transaction)
