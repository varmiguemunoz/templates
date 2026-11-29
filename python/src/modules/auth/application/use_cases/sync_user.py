from __future__ import annotations

from modules.auth.application.dtos.user_dto import UserDTO
from modules.auth.domain.entities.user import User
from modules.auth.domain.ports.user_repository import UserRepository
from modules.auth.domain.value_objects.clerk_user_id import ClerkUserId
from modules.auth.domain.value_objects.email import Email
from modules.auth.domain.value_objects.user_id import UserId
from shared.domain.events import EventBus


class SyncUserUseCase:
    def __init__(self, user_repository: UserRepository, event_bus: "EventBus | None" = None) -> None:
        self._repo = user_repository
        self._event_bus = event_bus

    async def execute(self, clerk_user_id: str, email: str | None) -> UserDTO:
        clerk_id = ClerkUserId(clerk_user_id)
        existing = await self._repo.find_by_clerk_id(clerk_id)
        if existing is not None:
            if email and existing.email.value != email:
                existing.update_email(Email(email))
                await self._repo.save(existing)
                if self._event_bus is not None:
                    await self._event_bus.publish_all(existing.pull_events())
            return _to_dto(existing)

        user = User.create(clerk_user_id=clerk_id, email=Email(email or f"{clerk_user_id}@unknown.local"))
        saved = await self._repo.save(user)
        if self._event_bus is not None:
            await self._event_bus.publish_all(saved.pull_events())
        return _to_dto(saved)


def _to_dto(user: User) -> UserDTO:
    return UserDTO(
        id=user.id.value,
        clerk_user_id=user.clerk_user_id.value,
        email=user.email.value,
        role=user.role.value,
    )