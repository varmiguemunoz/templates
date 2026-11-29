from dataclasses import dataclass
from datetime import UTC, datetime

from app.modules.demo.domain.credit_spender import CreditSpender

DEMO_ACTION_COST = 1


@dataclass(frozen=True)
class DemoResult:
    cost: int
    balance: int
    completed_at: datetime


class RunDemoAction:
    def __init__(self, credits: CreditSpender) -> None:
        self.credits = credits

    async def execute(self, user_id: str) -> DemoResult:
        balance = await self.credits.spend(user_id, DEMO_ACTION_COST, "Demo action")
        return DemoResult(cost=DEMO_ACTION_COST, balance=balance, completed_at=datetime.now(UTC))
