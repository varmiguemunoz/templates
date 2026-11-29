from __future__ import annotations

from abc import ABC, abstractmethod
from typing import Optional

from modules.auth.domain.entities.user import User
from modules.auth.domain.value_objects.clerk_user_id import ClerkUserId
from modules.auth.domain.value_objects.user_id import UserId


class UserRepository(ABC):
    @abstractmethod
    async def find_by_id(self, user_id: UserId) -> Optional[User]: ...

    @abstractmethod
    async def find_by_clerk_id(self, clerk_user_id: ClerkUserId) -> Optional[User]: ...

    @abstractmethod
    async def save(self, user: User) -> User: ...