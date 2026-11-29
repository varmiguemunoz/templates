from clerk_backend_api import Clerk
from clerk_backend_api.models import User as ClerkUser

from app.modules.auth.domain.user import UserProfile
from app.shared.infrastructure.config import settings


class ClerkIdentityProvider:
    def __init__(self) -> None:
        self.clerk = Clerk(bearer_auth=settings.clerk_secret_key)

    async def get_profile(self, user_id: str) -> UserProfile:
        user = await self.clerk.users.get_async(user_id=user_id)
        return UserProfile(email=primary_email_of(user), name=full_name_of(user), image_url=user.image_url)


def primary_email_of(user: ClerkUser) -> str | None:
    for email in user.email_addresses or []:
        if email.id == user.primary_email_address_id:
            return email.email_address
    return None


def full_name_of(user: ClerkUser) -> str | None:
    names = [name for name in (user.first_name, user.last_name) if name]
    return " ".join(names) or None
