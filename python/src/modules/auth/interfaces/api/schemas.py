from __future__ import annotations

from pydantic import BaseModel, EmailStr


class UserSchema(BaseModel):
    id: str
    clerk_user_id: str
    email: str
    role: str


class SyncUserRequest(BaseModel):
    clerk_user_id: str
    email: str | None = None


class TokenVerifyRequest(BaseModel):
    token: str