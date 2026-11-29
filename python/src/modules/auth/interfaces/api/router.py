from __future__ import annotations

from fastapi import APIRouter, Depends, Header, HTTPException

from modules.auth.application.dtos.user_dto import TokenPayloadDTO
from modules.auth.application.services.auth_service import AuthService
from modules.auth.interfaces.api.dependencies import get_auth_service
from modules.auth.interfaces.api.schemas import SyncUserRequest, UserSchema

router = APIRouter(prefix="/api", tags=["auth"])


def _extract_token(authorization: str | None) -> str:
    if not authorization or not authorization.lower().startswith("bearer "):
        raise HTTPException(status_code=401, detail="Missing bearer token")
    return authorization.split(" ", 1)[1].strip()


@router.get("/me", response_model=UserSchema)
async def get_me(
    authorization: str | None = Header(default=None),
    auth_service: AuthService = Depends(get_auth_service),
) -> UserSchema:
    token = _extract_token(authorization)
    payload: TokenPayloadDTO = await auth_service.verify(token)
    user = await auth_service.sync(payload.subject, payload.email)
    return UserSchema(
        id=user.id,
        clerk_user_id=user.clerk_user_id,
        email=user.email,
        role=user.role,
    )


@router.post("/auth/sync", response_model=UserSchema)
async def sync_user(
    body: SyncUserRequest,
    auth_service: AuthService = Depends(get_auth_service),
) -> UserSchema:
    user = await auth_service.sync(body.clerk_user_id, body.email)
    return UserSchema(
        id=user.id,
        clerk_user_id=user.clerk_user_id,
        email=user.email,
        role=user.role,
    )