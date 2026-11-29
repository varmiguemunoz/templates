from app.modules.credits.application.ensure_credit_account import EnsureCreditAccount


class GetBalance:
    def __init__(self, ensure_credit_account: EnsureCreditAccount) -> None:
        self.ensure_credit_account = ensure_credit_account

    async def execute(self, user_id: str) -> int:
        return await self.ensure_credit_account.execute(user_id)
