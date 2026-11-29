from dataclasses import dataclass
from datetime import datetime


@dataclass(frozen=True)
class UserProfile:
    email: str | None
    name: str | None
    image_url: str | None


@dataclass(frozen=True)
class User:
    id: str
    email: str | None
    name: str | None
    image_url: str | None
    created_at: datetime

    @classmethod
    def from_profile(cls, user_id: str, profile: UserProfile, created_at: datetime) -> "User":
        return cls(id=user_id, email=profile.email, name=profile.name, image_url=profile.image_url, created_at=created_at)
