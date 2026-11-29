from dataclasses import dataclass
from typing import Literal, Protocol


@dataclass(frozen=True)
class CreditGrant:
    user_id: str
    amount: int
    reason: Literal["subscription", "pack"]
    description: str
    idempotency_key: str


class CreditGranter(Protocol):
    async def grant(self, grant: CreditGrant) -> None: ...
