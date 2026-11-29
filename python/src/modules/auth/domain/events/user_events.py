from __future__ import annotations

from dataclasses import dataclass

from shared.domain.events import DomainEvent


@dataclass(frozen=True)
class UserCreated(DomainEvent):
    user_id: str = ""
    clerk_user_id: str = ""
    email: str = ""


@dataclass(frozen=True)
class UserUpdated(DomainEvent):
    user_id: str = ""
    email: str = ""