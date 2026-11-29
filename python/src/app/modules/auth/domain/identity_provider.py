from typing import Protocol

from app.modules.auth.domain.user import UserProfile


class IdentityProvider(Protocol):
    async def get_profile(self, user_id: str) -> UserProfile: ...
