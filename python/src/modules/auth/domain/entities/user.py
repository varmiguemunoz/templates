from __future__ import annotations

from dataclasses import dataclass, field
from datetime import datetime, timezone

from shared.domain.base_entity import AggregateRoot

from modules.auth.domain.value_objects.clerk_user_id import ClerkUserId
from modules.auth.domain.value_objects.email import Email
from modules.auth.domain.value_objects.role import Role
from modules.auth.domain.value_objects.user_id import UserId


@dataclass(eq=False)
class User(AggregateRoot):
    """User aggregate. Identified internally by id, linked to Clerk by clerk_user_id."""

    id: UserId = field(default_factory=lambda: UserId(str(__import__("uuid").uuid4())))
    clerk_user_id: ClerkUserId = field(default=None)  # type: ignore[assignment]
    email: Email = field(default=None)  # type: ignore[assignment]
    role: Role = field(default=Role.USER)
    created_at: datetime = field(default_factory=lambda: datetime.now(timezone.utc))
    updated_at: datetime = field(default_factory=lambda: datetime.now(timezone.utc))

    @classmethod
    def create(cls, clerk_user_id: ClerkUserId, email: Email, role: Role = Role.USER) -> "User":
        from modules.auth.domain.events.user_events import UserCreated

        user = cls(clerk_user_id=clerk_user_id, email=email, role=role)
        user.record_event(UserCreated(user_id=user.id.value, clerk_user_id=clerk_user_id.value, email=email.value))
        return user

    def update_email(self, email: Email) -> None:
        from modules.auth.domain.events.user_events import UserUpdated

        self.email = email
        self.updated_at = datetime.now(timezone.utc)
        self.record_event(UserUpdated(user_id=self.id.value, email=email.value))