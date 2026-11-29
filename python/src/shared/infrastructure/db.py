from __future__ import annotations

from motor.motor_asyncio import AsyncIOMotorClient, AsyncIOMotorDatabase

from shared.infrastructure.config import settings


class MongoDatabase:
    """Thin wrapper around Motor. One instance per process."""

    def __init__(self) -> None:
        self._client: AsyncIOMotorClient | None = None

    def connect(self) -> None:
        self._client = AsyncIOMotorClient(settings.mongo_uri)

    def close(self) -> None:
        if self._client is not None:
            self._client.close()
            self._client = None

    def get_db(self) -> AsyncIOMotorDatabase:
        if self._client is None:
            raise RuntimeError("Mongo not connected. Call connect() first.")
        return self._client[settings.mongo_db]


mongo_db = MongoDatabase()