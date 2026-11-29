from typing import Annotated

from clerk_backend_api.security import AuthenticateRequestOptions, authenticate_request_async
from fastapi import Depends, HTTPException, Request, status

from app.shared.infrastructure.config import settings

clerk_options = AuthenticateRequestOptions(
    secret_key=settings.clerk_secret_key,
    authorized_parties=[settings.frontend_url],
    accepts_token=["session_token"],
)


async def require_user_id(request: Request) -> str:
    if not has_bearer_token(request):
        raise HTTPException(status.HTTP_401_UNAUTHORIZED, "Unauthorized")

    request_state = await authenticate_request_async(request, clerk_options)
    user_id = request_state.payload.get("sub") if request_state.is_signed_in and request_state.payload else None
    if not user_id:
        raise HTTPException(status.HTTP_401_UNAUTHORIZED, "Unauthorized")

    return user_id


def has_bearer_token(request: Request) -> bool:
    scheme, _, token = request.headers.get("authorization", "").partition(" ")
    return scheme == "Bearer" and bool(token)


CurrentUserId = Annotated[str, Depends(require_user_id)]
