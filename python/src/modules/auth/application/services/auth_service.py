from __future__ import annotations

from modules.auth.application.dtos.user_dto import TokenPayloadDTO, UserDTO
from modules.auth.application.use_cases.get_current_user import GetCurrentUserUseCase
from modules.auth.application.use_cases.sync_user import SyncUserUseCase
from modules.auth.application.use_cases.verify_token import VerifyTokenUseCase


class AuthService:
    """Facade over auth use cases. Single entry point for the API layer."""

    def __init__(
        self,
        verify_token: VerifyTokenUseCase,
        sync_user: SyncUserUseCase,
        get_current_user: GetCurrentUserUseCase,
    ) -> None:
        self._verify = verify_token
        self._sync = sync_user
        self._get = get_current_user

    async def verify(self, token: str) -> TokenPayloadDTO:
        return await self._verify.execute(token)

    async def sync(self, clerk_user_id: str, email: str | None) -> UserDTO:
        return await self._sync.execute(clerk_user_id, email)

    async def current_user(self, clerk_user_id: str) -> UserDTO | None:
        return await self._get.execute(clerk_user_id)