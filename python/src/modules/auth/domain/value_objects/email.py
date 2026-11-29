from __future__ import annotations

import re

from shared.domain.value_object import ValueObject


class Email(ValueObject):
    value: str

    def _validate(self) -> None:
        if not re.match(r"^[^@\s]+@[^@\s]+\.[^@\s]+$", self.value):
            raise ValueError(f"Invalid email: {self.value}")