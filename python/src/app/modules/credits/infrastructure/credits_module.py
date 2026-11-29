from dataclasses import dataclass
from typing import Any

from fastapi import APIRouter
from pymongo.asynchronous.database import AsyncDatabase

from app.modules.credits.application.consume_credits import ConsumeCredits
from app.modules.credits.application.ensure_credit_account import EnsureCreditAccount
from app.modules.credits.application.get_balance import GetBalance
from app.modules.credits.application.grant_credits import GrantCredits
from app.modules.credits.application.list_transactions import ListTransactions
from app.modules.credits.infrastructure.http.credits_router import create_credits_router
from app.modules.credits.infrastructure.persistence.mongo_credit_account_repository import MongoCreditAccountRepository
from app.modules.credits.infrastructure.persistence.mongo_credit_ledger import MongoCreditLedger
from app.shared.infrastructure.config import settings


@dataclass(frozen=True)
class CreditsModule:
    routers: list[APIRouter]
    ledger: MongoCreditLedger
    grant_credits: GrantCredits
    consume_credits: ConsumeCredits


def create_credits_module(database: AsyncDatabase[dict[str, Any]]) -> CreditsModule:
    accounts = MongoCreditAccountRepository(database)
    ledger = MongoCreditLedger(database)
    ensure_credit_account = EnsureCreditAccount(accounts, ledger, settings.free_credits)

    router = create_credits_router(GetBalance(ensure_credit_account), ListTransactions(ledger))

    return CreditsModule(
        routers=[router],
        ledger=ledger,
        grant_credits=GrantCredits(ensure_credit_account, accounts, ledger),
        consume_credits=ConsumeCredits(ensure_credit_account, accounts, ledger),
    )
