import sys
from typing import Annotated

from pydantic import Field, ValidationError
from pydantic_settings import BaseSettings, SettingsConfigDict

Origin = Annotated[str, Field(pattern=r"^https?://[^/]+$")]


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

    port: int = 3000
    frontend_url: Origin
    mongodb_uri: Annotated[str, Field(min_length=1)]
    clerk_secret_key: Annotated[str, Field(pattern=r"^sk_")]
    clerk_webhook_signing_secret: Annotated[str, Field(min_length=1)]
    stripe_secret_key: Annotated[str, Field(pattern=r"^sk_")]
    stripe_webhook_secret: Annotated[str, Field(pattern=r"^whsec_")]
    free_credits: Annotated[int, Field(ge=0)] = 10


def load_settings() -> Settings:
    try:
        return Settings()  # pyright: ignore[reportCallIssue]
    except ValidationError as error:
        print(f"Invalid environment variables:\n{error}", file=sys.stderr)
        sys.exit(1)


settings = load_settings()
