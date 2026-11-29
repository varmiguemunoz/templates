from datetime import datetime

from fastapi import APIRouter

from app.modules.auth.application.ensure_user import EnsureUser
from app.shared.infrastructure.http.api_model import ApiModel
from app.shared.infrastructure.http.authentication import CurrentUserId


class CurrentUserResponse(ApiModel):
    id: str
    email: str | None
    name: str | None
    image_url: str | None
    created_at: datetime


def create_me_router(ensure_user: EnsureUser) -> APIRouter:
    router = APIRouter()

    @router.get("/me")
    async def me(user_id: CurrentUserId) -> CurrentUserResponse:
        user = await ensure_user.execute(user_id)
        return CurrentUserResponse(
            id=user.id,
            email=user.email,
            name=user.name,
            image_url=user.image_url,
            created_at=user.created_at,
        )

    return router
