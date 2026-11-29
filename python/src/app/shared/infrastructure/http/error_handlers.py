import logging

from fastapi import FastAPI, Request, status
from fastapi.exceptions import RequestValidationError
from fastapi.responses import JSONResponse
from starlette.exceptions import HTTPException

from app.shared.domain.domain_error import DomainError, DomainErrorCode

logger = logging.getLogger(__name__)

HTTP_STATUS_BY_ERROR_CODE: dict[DomainErrorCode, int] = {
    "NOT_FOUND": status.HTTP_404_NOT_FOUND,
    "INVALID": status.HTTP_400_BAD_REQUEST,
    "CONFLICT": status.HTTP_409_CONFLICT,
    "INSUFFICIENT_CREDITS": status.HTTP_402_PAYMENT_REQUIRED,
}


def register_error_handlers(app: FastAPI) -> None:
    @app.exception_handler(DomainError)
    async def handle_domain_error(_: Request, error: DomainError) -> JSONResponse:
        status_code = HTTP_STATUS_BY_ERROR_CODE[error.code]
        body = {"statusCode": status_code, "code": error.code, "message": error.message, **error.details}
        return JSONResponse(body, status_code=status_code)

    @app.exception_handler(RequestValidationError)
    async def handle_validation_error(_: Request, error: RequestValidationError) -> JSONResponse:
        problems = [{"field": ".".join(str(part) for part in problem["loc"]), "message": problem["msg"]} for problem in error.errors()]
        body = {"statusCode": 400, "code": "INVALID", "message": "Validation failed", "errors": problems}
        return JSONResponse(body, status_code=status.HTTP_400_BAD_REQUEST)

    @app.exception_handler(HTTPException)
    async def handle_http_error(_: Request, error: HTTPException) -> JSONResponse:
        body = {"statusCode": error.status_code, "message": error.detail}
        return JSONResponse(body, status_code=error.status_code, headers=error.headers)

    @app.exception_handler(Exception)
    async def handle_unexpected_error(_: Request, error: Exception) -> JSONResponse:
        logger.exception("Unexpected error", exc_info=error)
        body = {"statusCode": 500, "message": "Internal server error"}
        return JSONResponse(body, status_code=status.HTTP_500_INTERNAL_SERVER_ERROR)
