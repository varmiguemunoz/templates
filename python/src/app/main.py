from collections.abc import AsyncIterator
from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.modules.auth.infrastructure.auth_module import create_auth_module
from app.modules.credits.infrastructure.credits_module import create_credits_module
from app.modules.demo.infrastructure.demo_module import create_demo_module
from app.modules.payments.infrastructure.payments_module import create_payments_module
from app.shared.infrastructure.config import settings
from app.shared.infrastructure.http.error_handlers import register_error_handlers
from app.shared.infrastructure.http.rate_limit import RateLimitMiddleware
from app.shared.infrastructure.http.security_headers import SecurityHeadersMiddleware
from app.shared.infrastructure.mongo import database, mongo_client


def create_app() -> FastAPI:
    auth = create_auth_module(database)
    credits = create_credits_module(database)
    payments = create_payments_module(database, credits.grant_credits)
    demo = create_demo_module(credits.consume_credits)

    @asynccontextmanager
    async def lifespan(_: FastAPI) -> AsyncIterator[None]:
        await credits.ledger.create_indexes()
        yield
        await mongo_client.close()

    app = FastAPI(lifespan=lifespan, docs_url=None, redoc_url=None, openapi_url=None)

    for router in [*auth.routers, *credits.routers, *payments.routers, *demo.routers]:
        app.include_router(router)

    register_error_handlers(app)
    app.add_middleware(SecurityHeadersMiddleware)
    app.add_middleware(RateLimitMiddleware)
    app.add_middleware(
        CORSMiddleware,
        allow_origins=[settings.frontend_url],
        allow_methods=["GET", "POST"],
        allow_headers=["Authorization", "Content-Type"],
    )
    return app


app = create_app()
