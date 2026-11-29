from datetime import UTC, datetime
from typing import Any

from bson import ObjectId
from pymongo.asynchronous.database import AsyncDatabase
from pymongo.errors import DuplicateKeyError

from app.modules.credits.domain.credit_transaction import CreditPage, CreditTransaction, NewCreditTransaction


class MongoCreditLedger:
    def __init__(self, database: AsyncDatabase[dict[str, Any]]) -> None:
        self.collection = database["credittransactions"]

    async def create_indexes(self) -> None:
        await self.collection.create_index([("userId", 1), ("_id", -1)])
        await self.collection.create_index(
            [("idempotencyKey", 1)],
            unique=True,
            partialFilterExpression={"idempotencyKey": {"$type": "string"}},
        )

    async def record_once(self, transaction: NewCreditTransaction) -> bool:
        try:
            await self.collection.insert_one(to_document(transaction))
            return True
        except DuplicateKeyError:
            return False

    async def list(self, user_id: str, cursor: str | None, limit: int) -> CreditPage:
        query: dict[str, Any] = {"userId": user_id}
        if cursor:
            query["_id"] = {"$lt": ObjectId(cursor)}

        documents = await self.collection.find(query).sort("_id", -1).limit(limit + 1).to_list()
        has_more = len(documents) > limit
        page = documents[:limit]

        return CreditPage(
            items=[to_credit_transaction(document) for document in page],
            next_cursor=str(page[-1]["_id"]) if has_more else None,
        )


def to_document(transaction: NewCreditTransaction) -> dict[str, Any]:
    return {
        "userId": transaction.user_id,
        "amount": transaction.amount,
        "reason": transaction.reason,
        "description": transaction.description,
        "idempotencyKey": transaction.idempotency_key,
        "createdAt": datetime.now(UTC),
    }


def to_credit_transaction(document: dict[str, Any]) -> CreditTransaction:
    return CreditTransaction(
        id=str(document["_id"]),
        user_id=document["userId"],
        amount=document["amount"],
        reason=document["reason"],
        description=document["description"],
        idempotency_key=document.get("idempotencyKey"),
        created_at=document["createdAt"],
    )
