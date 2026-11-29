import json
from typing import Any

from fastapi import APIRouter, HTTPException, Request, status
from svix.webhooks import Webhook, WebhookVerificationError

from app.modules.auth.application.sync_user import SyncUser
from app.modules.auth.domain.user import UserProfile
from app.shared.infrastructure.config import settings

clerk_webhook = Webhook(settings.clerk_webhook_signing_secret)


def create_clerk_webhook_router(sync_user: SyncUser) -> APIRouter:
    router = APIRouter()

    @router.post("/webhooks/clerk")
    async def handle(request: Request) -> dict[str, bool]:
        event = verify_clerk_event(await request.body(), dict(request.headers))
        event_type = event.get("type")
        user = event.get("data", {})

        if event_type in ("user.created", "user.updated"):
            await sync_user.save_profile(user["id"], to_user_profile(user))

        if event_type == "user.deleted" and user.get("id"):
            await sync_user.remove(user["id"])

        return {"received": True}

    return router


def verify_clerk_event(body: bytes, headers: dict[str, str]) -> dict[str, Any]:
    try:
        clerk_webhook.verify(body, headers)
    except WebhookVerificationError as error:
        raise HTTPException(status.HTTP_400_BAD_REQUEST, "Invalid webhook signature") from error
    return json.loads(body)


def to_user_profile(user: dict[str, Any]) -> UserProfile:
    primary_email = next(
        (email for email in user.get("email_addresses", []) if email.get("id") == user.get("primary_email_address_id")),
        None,
    )
    names = [name for name in (user.get("first_name"), user.get("last_name")) if name]

    return UserProfile(
        email=primary_email["email_address"] if primary_email else None,
        name=" ".join(names) or None,
        image_url=user.get("image_url"),
    )
