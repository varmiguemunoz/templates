from __future__ import annotations

from dataclasses import dataclass, field
from typing import Any
from uuid import UUID, uuid4


@dataclass(eq=False)
class Entity:
    """Base entity identified by an id. Equality is by identity, not by value."""

    id: UUID = field(default_factory=uuid4, kw_only=True)

    def __eq__(self, other: object) -> bool:
        if not isinstance(other, Entity):
            return NotImplemented
        return self.id == other.id

    def __hash__(self) -> int:
        return hash(self.id)


@dataclass(eq=False)
class AggregateRoot(Entity):
    """Aggregate root that collects domain events."""

    _events: list[Any] = field(default_factory=list, init=False, repr=False)

    def record_event(self, event: Any) -> None:
        self._events.append(event)

    def pull_events(self) -> list[Any]:
        events = list(self._events)
        self._events.clear()
        return events