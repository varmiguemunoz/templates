from __future__ import annotations

from typing import Optional

from motor.motor_asyncio import AsyncIOMotorDatabase

from modules.auth.domain.entities.user import User
from modules.auth.domain.ports.user_repository import UserRepository
from modules.auth.domain.value_objects.clerk_user_id import ClerkUserId
from modules.auth.domain.value_objects.user_id import UserId
from modules.auth.infrastructure.mappers.user_mapper import from_document, to_document


class MongoUserRepository(UserRepository):
    def __init__(self, db: AsyncIOMotorDatabase) -> None:
        self._collection = db["users"]

    async def find_by_id(self, user_id: UserId) -> Optional[User]:
        doc = await self._collection.find_one({"_id": user_id.value})
        return from_document(doc) if doc else None

    async def find_by_clerk_id(self, clerk_user_id: ClerkUserId) -> Optional[User]:
        doc = await self._collection.find_one({"clerk_user_id": clerk_user_id.value})
        return from_document(doc) if doc else None

    async def save(self, user: User) -> User:
        doc = to_document(user)
        await self._collection.replace_one({"_id": user.id.value}, doc, upsert=True)
        return user