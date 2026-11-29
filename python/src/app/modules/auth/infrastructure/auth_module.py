from dataclasses import dataclass
from typing import Any

from fastapi import APIRouter
from pymongo.asynchronous.database import AsyncDatabase

from app.modules.auth.application.ensure_user import EnsureUser
from app.modules.auth.application.sync_user import SyncUser
from app.modules.auth.infrastructure.clerk.clerk_identity_provider import ClerkIdentityProvider
from app.modules.auth.infrastructure.http.clerk_webhook_router import create_clerk_webhook_router
from app.modules.auth.infrastructure.http.me_router import create_me_router
from app.modules.auth.infrastructure.persistence.mongo_user_repository import MongoUserRepository


@dataclass(frozen=True)
class AuthModule:
    routers: list[APIRouter]


def create_auth_module(database: AsyncDatabase[dict[str, Any]]) -> AuthModule:
    users = MongoUserRepository(database)
    ensure_user = EnsureUser(users, ClerkIdentityProvider())
    sync_user = SyncUser(users)

    return AuthModule(routers=[create_me_router(ensure_user), create_clerk_webhook_router(sync_user)])
