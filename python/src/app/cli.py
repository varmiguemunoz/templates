import uvicorn

from app.shared.infrastructure.config import settings


def dev() -> None:
    uvicorn.run("app.main:app", port=settings.port, reload=True, reload_dirs=["src"])


def start() -> None:
    uvicorn.run("app.main:app", host="0.0.0.0", port=settings.port)
