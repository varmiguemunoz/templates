from app.modules.credits.application.consume_credits import ConsumeCredits


class CreditsModuleSpender:
    def __init__(self, consume_credits: ConsumeCredits) -> None:
        self.consume_credits = consume_credits

    async def spend(self, user_id: str, amount: int, description: str) -> int:
        return await self.consume_credits.execute(user_id, amount, description)
