from typing import Protocol


class CreditSpender(Protocol):
    async def spend(self, user_id: str, amount: int, description: str) -> int: ...
