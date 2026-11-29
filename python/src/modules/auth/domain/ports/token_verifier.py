from __future__ import annotations

from abc import ABC, abstractmethod
from dataclasses import dataclass


@dataclass(frozen=True)
class TokenPayload:
    subject: str  # clerk user id
    email: str | None = None


class TokenVerifier(ABC):
    @abstractmethod
    async def verify(self, token: str) -> TokenPayload: ...