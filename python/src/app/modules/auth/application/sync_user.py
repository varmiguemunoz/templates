from datetime import UTC, datetime

from app.modules.auth.domain.user import User, UserProfile
from app.modules.auth.domain.user_repository import UserRepository


class SyncUser:
    def __init__(self, users: UserRepository) -> None:
        self.users = users

    async def save_profile(self, user_id: str, profile: UserProfile) -> None:
        existing_user = await self.users.find_by_id(user_id)
        created_at = existing_user.created_at if existing_user else datetime.now(UTC)
        await self.users.save(User.from_profile(user_id, profile, created_at))

    async def remove(self, user_id: str) -> None:
        await self.users.delete(user_id)
