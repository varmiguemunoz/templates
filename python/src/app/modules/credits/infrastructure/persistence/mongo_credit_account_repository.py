from typing import Any

from pymongo import ReturnDocument
from pymongo.asynchronous.database import AsyncDatabase


class MongoCreditAccountRepository:
    def __init__(self, database: AsyncDatabase[dict[str, Any]]) -> None:
        self.collection = database["creditaccounts"]

    async def find_balance(self, user_id: str) -> int | None:
        account = await self.collection.find_one({"_id": user_id})
        return account["balance"] if account else None

    async def create_if_missing(self, user_id: str, initial_balance: int) -> int:
        account = await self.collection.find_one_and_update(
            {"_id": user_id},
            {"$setOnInsert": {"balance": initial_balance}},
            upsert=True,
            return_document=ReturnDocument.AFTER,
        )
        return account["balance"] if account else initial_balance

    async def add(self, user_id: str, amount: int) -> int:
        account = await self.collection.find_one_and_update(
            {"_id": user_id},
            {"$inc": {"balance": amount}},
            return_document=ReturnDocument.AFTER,
        )
        return account["balance"] if account else 0

    async def subtract_if_enough(self, user_id: str, amount: int) -> int | None:
        account_with_enough_credits = {"_id": user_id, "balance": {"$gte": amount}}
        account = await self.collection.find_one_and_update(
            account_with_enough_credits,
            {"$inc": {"balance": -amount}},
            return_document=ReturnDocument.AFTER,
        )
        return account["balance"] if account else None
