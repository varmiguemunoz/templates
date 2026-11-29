from typing import Protocol

from app.modules.auth.domain.user import User


class UserRepository(Protocol):
    async def find_by_id(self, user_id: str) -> User | None: ...

    async def save(self, user: User) -> User: ...

    async def delete(self, user_id: str) -> None: ...
