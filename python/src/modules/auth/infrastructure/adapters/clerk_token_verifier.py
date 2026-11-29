from __future__ import annotations

import time
from typing import Any

import httpx
from jose import jwt

from modules.auth.domain.ports.token_verifier import TokenPayload, TokenVerifier
from shared.infrastructure.config import settings


class ClerkTokenVerifier(TokenVerifier):
    """Verifies Clerk session JWTs using JWKS."""

    def __init__(self, jwks_url: str | None = None, cache_ttl: int = 3600) -> None:
        self._jwks_url = jwks_url or settings.clerk_jwks_url
        self._cache_ttl = cache_ttl
        self._jwks: dict[str, Any] | None = None
        self._fetched_at: float = 0.0

    async def _get_jwks(self) -> dict[str, Any]:
        now = time.time()
        if self._jwks is None or now - self._fetched_at > self._cache_ttl:
            async with httpx.AsyncClient() as client:
                resp = await client.get(self._jwks_url, timeout=10.0)
                resp.raise_for_status()
                self._jwks = resp.json()
                self._fetched_at = now
        return self._jwks

    async def verify(self, token: str) -> TokenPayload:
        jwks = await self._get_jwks()
        # find the signing key
        unverified_header = jwt.get_unverified_header(token)
        kid = unverified_header.get("kid")
        key = next((k for k in jwks.get("keys", []) if k.get("kid") == kid), None)
        if key is None:
            raise ValueError("Signing key not found in JWKS")

        claims = jwt.decode(
            token,
            key,
            algorithms=["RS256"],
            options={"verify_aud": False},
        )
        return TokenPayload(subject=claims.get("sub", ""), email=claims.get("email"))