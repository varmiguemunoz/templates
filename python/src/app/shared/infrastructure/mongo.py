from pymongo import AsyncMongoClient

from app.shared.infrastructure.config import settings

DEFAULT_DATABASE_NAME = "app"

mongo_client: AsyncMongoClient = AsyncMongoClient(settings.mongodb_uri, tz_aware=True)
database = mongo_client.get_default_database(DEFAULT_DATABASE_NAME)
