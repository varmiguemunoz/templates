from app.modules.credits.application.grant_credits import GrantCredits
from app.modules.credits.domain.credit_transaction import NewCreditTransaction
from app.modules.payments.domain.credit_granter import CreditGrant


class CreditsModuleGranter:
    def __init__(self, grant_credits: GrantCredits) -> None:
        self.grant_credits = grant_credits

    async def grant(self, grant: CreditGrant) -> None:
        transaction = NewCreditTransaction(
            user_id=grant.user_id,
            amount=grant.amount,
            reason=grant.reason,
            description=grant.description,
            idempotency_key=grant.idempotency_key,
        )
        await self.grant_credits.execute(transaction)
