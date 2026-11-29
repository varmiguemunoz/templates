from __future__ import annotations

from enum import Enum

from shared.domain.value_object import ValueObject


class Role(str, Enum):
    USER = "user"
    ADMIN = "admin"