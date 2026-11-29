from typing import Any, Literal

DomainErrorCode = Literal["NOT_FOUND", "INVALID", "CONFLICT", "INSUFFICIENT_CREDITS"]


class DomainError(Exception):
    code: DomainErrorCode
    message: str
    details: dict[str, Any]

    def __init__(self, code: DomainErrorCode, message: str, details: dict[str, Any] | None = None) -> None:
        super().__init__(message)
        self.code = code
        self.message = message
        self.details = details or {}
