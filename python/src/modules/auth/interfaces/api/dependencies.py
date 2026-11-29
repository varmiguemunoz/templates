from __future__ import annotations

from fastapi import Request

from modules.auth.application.services.auth_service import AuthService
from modules.auth.application.use_cases.get_current_user import GetCurrentUserUseCase
from modules.auth.application.use_cases.sync_user import SyncUserUseCase
from modules.auth.application.use_cases.verify_token import VerifyTokenUseCase
from modules.auth.infrastructure.adapters.clerk_token_verifier import ClerkTokenVerifier
from modules.auth.infrastructure.adapters.mongo_user_repository import MongoUserRepository
from shared.domain.events import EventBus
from shared.infrastructure.db import mongo_db


def get_event_bus(request: Request) -> EventBus:
    bus = getattr(request.app.state, "event_bus", None)
    if bus is None:
        bus = EventBus()
        request.app.state.event_bus = bus
    return bus


def get_auth_service(request: Request) -> AuthService:
    db = mongo_db.get_db()
    repo = MongoUserRepository(db)
    verifier = ClerkTokenVerifier()
    bus = get_event_bus(request)
    return AuthService(
        verify_token=VerifyTokenUseCase(verifier),
        sync_user=SyncUserUseCase(repo, bus),
        get_current_user=GetCurrentUserUseCase(repo),
    )