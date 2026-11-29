from dataclasses import dataclass
from datetime import datetime
from typing import Literal

CreditReason = Literal["signup", "subscription", "pack", "usage"]


@dataclass(frozen=True)
class NewCreditTransaction:
    user_id: str
    amount: int
    reason: CreditReason
    description: str
    idempotency_key: str | None


@dataclass(frozen=True)
class CreditTransaction:
    id: str
    user_id: str
    amount: int
    reason: CreditReason
    description: str
    idempotency_key: str | None
    created_at: datetime


@dataclass(frozen=True)
class CreditPage:
    items: list[CreditTransaction]
    next_cursor: str | None
