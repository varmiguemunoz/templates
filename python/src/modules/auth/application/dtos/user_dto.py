from __future__ import annotations

from dataclasses import dataclass


@dataclass(frozen=True)
class UserDTO:
    id: str
    clerk_user_id: str
    email: str
    role: str


@dataclass(frozen=True)
class TokenPayloadDTO:
    subject: str
    email: str | None = None