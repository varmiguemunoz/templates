from __future__ import annotations

from shared.domain.value_object import ValueObject


class UserId(ValueObject):
    """Internal user id (UUID string)."""

    value: str

    def _validate(self) -> None:
        if not self.value or not isinstance(self.value, str):
            raise ValueError("UserId must be a non-empty string")