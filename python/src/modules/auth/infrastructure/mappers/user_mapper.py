from __future__ import annotations

from modules.auth.domain.entities.user import User
from modules.auth.domain.value_objects.clerk_user_id import ClerkUserId
from modules.auth.domain.value_objects.email import Email
from modules.auth.domain.value_objects.role import Role
from modules.auth.domain.value_objects.user_id import UserId


def to_document(user: User) -> dict:
    return {
        "_id": user.id.value,
        "clerk_user_id": user.clerk_user_id.value,
        "email": user.email.value,
        "role": user.role.value,
        "created_at": user.created_at,
        "updated_at": user.updated_at,
    }


def from_document(doc: dict) -> User:
    user = User(
        id=UserId(doc["_id"]),
        clerk_user_id=ClerkUserId(doc["clerk_user_id"]),
        email=Email(doc["email"]),
        role=Role(doc.get("role", "user")),
        created_at=doc.get("created_at"),
        updated_at=doc.get("updated_at"),
    )
    # reset events collected during reconstruction
    user.pull_events()
    return user