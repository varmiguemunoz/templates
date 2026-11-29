import json
from typing import Any

from fastapi import APIRouter, Header, HTTPException, Request, status
from stripe import SignatureVerificationError, WebhookSignature

from app.modules.payments.application.handle_payment_event import HandlePaymentEvent
from app.modules.payments.infrastructure.stripe.stripe_event_mapper import to_payment_event
from app.shared.infrastructure.config import settings

SIGNATURE_TOLERANCE_IN_SECONDS = 300


def create_stripe_webhook_router(handle_payment_event: HandlePaymentEvent) -> APIRouter:
    router = APIRouter()

    @router.post("/webhooks/stripe")
    async def handle(request: Request, stripe_signature: str | None = Header(default=None)) -> dict[str, bool]:
        stripe_event = verify_stripe_event(await request.body(), stripe_signature)

        payment_event = to_payment_event(stripe_event)
        if payment_event:
            await handle_payment_event.execute(payment_event)

        return {"received": True}

    return router


def verify_stripe_event(body: bytes, signature: str | None) -> dict[str, Any]:
    if not body or not signature:
        raise HTTPException(status.HTTP_400_BAD_REQUEST, "Missing webhook signature")

    try:
        WebhookSignature.verify_header(body.decode(), signature, settings.stripe_webhook_secret, SIGNATURE_TOLERANCE_IN_SECONDS)
    except SignatureVerificationError as error:
        raise HTTPException(status.HTTP_400_BAD_REQUEST, "Invalid webhook signature") from error

    return json.loads(body)
