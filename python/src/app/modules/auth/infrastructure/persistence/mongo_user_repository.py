from typing import Any

from pymongo.asynchronous.database import AsyncDatabase

from app.modules.auth.domain.user import User


class MongoUserRepository:
    def __init__(self, database: AsyncDatabase[dict[str, Any]]) -> None:
        self.collection = database["users"]

    async def find_by_id(self, user_id: str) -> User | None:
        document = await self.collection.find_one({"_id": user_id})
        return to_user(document) if document else None

    async def save(self, user: User) -> User:
        fields = {"email": user.email, "name": user.name, "imageUrl": user.image_url, "createdAt": user.created_at}
        await self.collection.update_one({"_id": user.id}, {"$set": fields}, upsert=True)
        return user

    async def delete(self, user_id: str) -> None:
        await self.collection.delete_one({"_id": user_id})


def to_user(document: dict[str, Any]) -> User:
    return User(
        id=document["_id"],
        email=document.get("email"),
        name=document.get("name"),
        image_url=document.get("imageUrl"),
        created_at=document["createdAt"],
    )
