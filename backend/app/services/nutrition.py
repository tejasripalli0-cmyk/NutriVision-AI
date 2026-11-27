"""Nutrition lookup layer.

Order of preference:
  1. USDA FoodData Central (only if USDA_API_KEY is configured and the lookup
     succeeds and passes a sanity check against the local reference value).
  2. Bundled local approximate database (app/data/nutrition.json).
The app always works without any API key.
"""
import json
import logging
from typing import Dict, Optional, Tuple

import httpx

from app.config import DATA_DIR, Settings
from app.models.schemas import Macros, Nutrients, NutritionPayload, Serving
from app.services.catalog import get_catalog

log = logging.getLogger("nutrivision.nutrition")

USDA_URL = "https://api.nal.usda.gov/fdc/v1/foods/search"
# nutrient id -> our field (ids per USDA FoodData Central)
USDA_IDS = {1008: "calories", 1003: "protein_g", 1005: "carbs_g", 1004: "fat_g",
            1258: "saturated_fat_g", 1079: "fiber_g", 2000: "sugar_g",
            1093: "sodium_mg", 1253: "cholesterol_mg"}
LOCAL_NOTE = ("Approximate typical values from the bundled reference table. They are not "
              "laboratory-verified and vary with recipe and portion size.")
USDA_NOTE = "Per 100 g from USDA FoodData Central (Survey/FNDDS), the closest match found."
SERVING_NOTE = ("The serving size is an estimate. The model identifies the food but cannot "
                "measure its weight from a photo.")


class NutritionService:
    def __init__(self, settings: Settings):
        self.settings = settings
        doc = json.loads((DATA_DIR / "nutrition.json").read_text(encoding="utf-8"))
        self.local: Dict[str, dict] = doc["foods"]
        self._usda_cache: Dict[str, Optional[Dict[str, float]]] = {}

    @property
    def usda_enabled(self) -> bool:
        return bool(self.settings.usda_api_key.strip())

    def has(self, key: str) -> bool:
        return key in self.local

    def serving_of(self, key: str) -> Optional[Tuple[float, str]]:
        e = self.local.get(key)
        return (e["serving_g"], e["serving_label"]) if e else None

    # ----------------------------------------------------------------- USDA
    def _usda_lookup(self, key: str) -> Optional[Dict[str, float]]:
        if key in self._usda_cache:
            return self._usda_cache[key]
        result: Optional[Dict[str, float]] = None
        try:
            resp = httpx.get(USDA_URL, timeout=self.settings.usda_timeout_seconds, params={
                "api_key": self.settings.usda_api_key, "query": get_catalog().display_name(key),
                "dataType": "Survey (FNDDS)", "pageSize": 3})
            resp.raise_for_status()
            for food in resp.json().get("foods", []):
                vals: Dict[str, float] = {}
                for n in food.get("foodNutrients", []):
                    field = USDA_IDS.get(n.get("nutrientId"))
                    if field and n.get("value") is not None:
                        vals[field] = float(n["value"])
                if all(k in vals for k in ("calories", "protein_g", "carbs_g", "fat_g")):
                    local = self.local.get(key)
                    if local and abs(vals["calories"] - local["calories"]) > 0.5 * local["calories"]:
                        continue  # implausible match for this dish: keep looking / fall back
                    result = vals
                    break
        except Exception as exc:  # noqa: BLE001 - any failure falls back to local data
            log.warning("USDA lookup failed for %s: %s", key, type(exc).__name__)
        self._usda_cache[key] = result
        return result

    # --------------------------------------------------------------- public
    def get_payload(self, key: str, grams: Optional[float] = None,
                    use_usda: bool = True) -> Optional[NutritionPayload]:
        entry = self.local.get(key)
        if entry is None:
            return None
        base = {k: v for k, v in entry.items() if k not in ("serving_g", "serving_label")}
        source, note = "local_approximate", LOCAL_NOTE
        notes = [SERVING_NOTE]
        if use_usda and self.usda_enabled:
            usda = self._usda_lookup(key)
            if usda:
                base.update(usda)
                source, note = "usda_fooddata_central", USDA_NOTE
            else:
                notes.append("USDA lookup was unavailable or did not match; showing bundled approximate values.")
        serving_g = float(grams) if grams else float(entry["serving_g"])
        label = entry["serving_label"] if not grams else f"{serving_g:g} g"
        per_100 = Nutrients(**base)
        per_serv = scale(per_100, serving_g)
        return NutritionPayload(
            food_key=key, display_name=get_catalog().display_name(key), source=source,
            source_note=note, per_100g=per_100,
            serving=Serving(grams=serving_g, label=label, is_estimate=True),
            per_serving=per_serv, macros=macros_of(per_serv), notes=notes)


def scale(n: Nutrients, grams: float) -> Nutrients:
    f = grams / 100.0
    return Nutrients(**{k: (None if v is None else round(v * f, 1)) for k, v in n.model_dump().items()})


def macros_of(n: Nutrients) -> Macros:
    p, c, f = n.protein_g * 4, n.carbs_g * 4, n.fat_g * 9
    total = p + c + f
    pct = (lambda x: round(100 * x / total, 1)) if total > 0 else (lambda x: 0.0)
    return Macros(protein_kcal=round(p, 1), carbs_kcal=round(c, 1), fat_kcal=round(f, 1),
                  total_kcal_from_macros=round(total, 1),
                  protein_pct=pct(p), carbs_pct=pct(c), fat_pct=pct(f))
