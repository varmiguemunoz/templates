from __future__ import annotations

from modules.auth.application.dtos.user_dto import TokenPayloadDTO
from modules.auth.domain.ports.token_verifier import TokenVerifier


class VerifyTokenUseCase:
    def __init__(self, token_verifier: TokenVerifier) -> None:
        self._verifier = token_verifier

    async def execute(self, token: str) -> TokenPayloadDTO:
        payload = await self._verifier.verify(token)
        return TokenPayloadDTO(subject=payload.subject, email=payload.email)