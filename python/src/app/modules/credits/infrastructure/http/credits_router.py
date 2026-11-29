from datetime import datetime
from typing import Annotated

from fastapi import APIRouter, Query

from app.modules.credits.application.get_balance import GetBalance
from app.modules.credits.application.list_transactions import ListTransactions
from app.modules.credits.domain.credit_transaction import CreditReason, CreditTransaction
from app.shared.infrastructure.http.api_model import ApiModel
from app.shared.infrastructure.http.authentication import CurrentUserId

MONGO_ID_PATTERN = r"^[a-fA-F0-9]{24}$"

Cursor = Annotated[str | None, Query(pattern=MONGO_ID_PATTERN)]
PageSize = Annotated[int, Query(ge=1, le=100)]


class BalanceResponse(ApiModel):
    balance: int


class TransactionResponse(ApiModel):
    id: str
    amount: int
    reason: CreditReason
    description: str
    created_at: datetime


class TransactionPageResponse(ApiModel):
    items: list[TransactionResponse]
    next_cursor: str | None


def create_credits_router(get_balance: GetBalance, list_transactions: ListTransactions) -> APIRouter:
    router = APIRouter(prefix="/credits")

    @router.get("/balance")
    async def balance(user_id: CurrentUserId) -> BalanceResponse:
        return BalanceResponse(balance=await get_balance.execute(user_id))

    @router.get("/transactions")
    async def transactions(user_id: CurrentUserId, cursor: Cursor = None, limit: PageSize = 20) -> TransactionPageResponse:
        page = await list_transactions.execute(user_id, cursor, limit)
        return TransactionPageResponse(items=[to_response(item) for item in page.items], next_cursor=page.next_cursor)

    return router


def to_response(transaction: CreditTransaction) -> TransactionResponse:
    return TransactionResponse(
        id=transaction.id,
        amount=transaction.amount,
        reason=transaction.reason,
        description=transaction.description,
        created_at=transaction.created_at,
    )
