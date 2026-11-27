"""Food metadata catalog (local JSON): names, cuisine, category, related foods."""
import json
from functools import lru_cache
from typing import Dict, List, Optional

from app.config import DATA_DIR
from app.models.schemas import FoodInfo, FoodListItem
from app.utils.text import normalize_key


class Catalog:
    def __init__(self):
        self.meta: Dict[str, dict] = json.loads((DATA_DIR / "food_metadata.json").read_text(encoding="utf-8"))

    def resolve(self, name: str) -> Optional[str]:
        key = normalize_key(name)
        if key in self.meta:
            return key
        for k, m in self.meta.items():  # also accept the display name
            if normalize_key(m["display_name"]) == key:
                return k
        return None

    def display_name(self, key: str) -> str:
        m = self.meta.get(key)
        return m["display_name"] if m else key.replace("_", " ").title()

    def info(self, key: str) -> Optional[FoodInfo]:
        m = self.meta.get(key)
        if not m:
            return None
        return FoodInfo(key=key, display_name=m["display_name"], cuisine=m["cuisine"],
                        category=m["category"], role=m["role"], description=m["description"],
                        ingredients=m["ingredients"], classifiable=m["classifiable"])

    def list_items(self, classifiable: bool) -> List[FoodListItem]:
        out = [FoodListItem(key=k, display_name=m["display_name"], cuisine=m["cuisine"],
                            category=m["category"], classifiable=m["classifiable"])
               for k, m in self.meta.items() if m["classifiable"] == classifiable]
        return sorted(out, key=lambda x: x.display_name)


@lru_cache
def get_catalog() -> Catalog:
    return Catalog()
