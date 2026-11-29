import json
from pathlib import Path
from typing import Annotated, Literal

from pydantic import BaseModel, Field, PositiveInt, TypeAdapter

CATALOG_FILE = Path.cwd() / "catalog.json"


class PlanEntry(BaseModel):
    id: str
    kind: Literal["plan"]
    name: str
    credits: PositiveInt
    interval: Literal["month", "year", "lifetime"]
    lookup_key: str = Field(alias="lookupKey")


class PackEntry(BaseModel):
    id: str
    kind: Literal["pack"]
    name: str
    credits: PositiveInt
    lookup_key: str = Field(alias="lookupKey")


CatalogEntry = Annotated[PlanEntry | PackEntry, Field(discriminator="kind")]

catalog_entries_adapter = TypeAdapter(list[CatalogEntry])


def read_catalog_file() -> list[PlanEntry | PackEntry]:
    content = json.loads(CATALOG_FILE.read_text())
    return catalog_entries_adapter.validate_python(content["products"])
