from __future__ import annotations

from shared.domain.value_object import ValueObject


class ClerkUserId(ValueObject):
    """Clerk's external user id."""

    value: str

    def _validate(self) -> None:
        if not self.value or not self.value.startswith("user_"):
            raise ValueError("ClerkUserId must start with 'user_'")