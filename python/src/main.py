from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from modules.auth.interfaces.api.router import router as auth_router
from shared.domain.events import EventBus
from shared.infrastructure.config import settings
from shared.infrastructure.db import mongo_db


@asynccontextmanager
async def lifespan(app: FastAPI):
    mongo_db.connect()
    app.state.event_bus = EventBus()
    yield
    mongo_db.close()


def create_app() -> FastAPI:
    app = FastAPI(title="python", version="0.1.0", lifespan=lifespan)

    app.add_middleware(
        CORSMiddleware,
        allow_origins=settings.cors_origins.split(","),
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )

    app.include_router(auth_router)
    return app


app = create_app()
