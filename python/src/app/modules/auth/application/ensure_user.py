from datetime import UTC, datetime

from app.modules.auth.domain.identity_provider import IdentityProvider
from app.modules.auth.domain.user import User
from app.modules.auth.domain.user_repository import UserRepository


class EnsureUser:
    def __init__(self, users: UserRepository, identity_provider: IdentityProvider) -> None:
        self.users = users
        self.identity_provider = identity_provider

    async def execute(self, user_id: str) -> User:
        existing_user = await self.users.find_by_id(user_id)
        if existing_user:
            return existing_user

        profile = await self.identity_provider.get_profile(user_id)
        return await self.users.save(User.from_profile(user_id, profile, created_at=datetime.now(UTC)))
