from app.modules.credits.application.ensure_credit_account import EnsureCreditAccount
from app.modules.credits.domain.credit_account_repository import CreditAccountRepository
from app.modules.credits.domain.credit_ledger import CreditLedger
from app.modules.credits.domain.credit_rules import assert_positive_credits
from app.modules.credits.domain.credit_transaction import NewCreditTransaction


class GrantCredits:
    def __init__(self, ensure_credit_account: EnsureCreditAccount, accounts: CreditAccountRepository, ledger: CreditLedger) -> None:
        self.ensure_credit_account = ensure_credit_account
        self.accounts = accounts
        self.ledger = ledger

    async def execute(self, grant: NewCreditTransaction) -> None:
        assert_positive_credits(grant.amount)
        await self.ensure_credit_account.execute(grant.user_id)

        was_recorded = await self.ledger.record_once(grant)
        if not was_recorded:
            return

        await self.accounts.add(grant.user_id, grant.amount)
