from __future__ import annotations

from typing import Optional

from modules.auth.application.dtos.user_dto import UserDTO
from modules.auth.domain.ports.user_repository import UserRepository
from modules.auth.domain.value_objects.clerk_user_id import ClerkUserId


class GetCurrentUserUseCase:
    def __init__(self, user_repository: UserRepository) -> None:
        self._repo = user_repository

    async def execute(self, clerk_user_id: str) -> Optional[UserDTO]:
        user = await self._repo.find_by_clerk_id(ClerkUserId(clerk_user_id))
        if user is None:
            return None
        return UserDTO(
            id=user.id.value,
            clerk_user_id=user.clerk_user_id.value,
            email=user.email.value,
            role=user.role.value,
        )