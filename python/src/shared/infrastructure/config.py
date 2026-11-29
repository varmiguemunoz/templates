from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8", extra="ignore")

    app_env: str = "development"
    app_port: int = 8000
    cors_origins: str = "http://localhost:5173"

    mongo_uri: str = "mongodb://localhost:27017"
    mongo_db: str = "startup"

    clerk_secret_key: str = ""
    clerk_jwks_url: str = ""

    stripe_secret_key: str = ""
    stripe_webhook_secret: str = ""


settings = Settings()