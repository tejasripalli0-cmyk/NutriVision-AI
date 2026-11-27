"""Content-based food recommender.

Candidates are scored from several independent signals and the top results are
returned with an honest, fact-based reason:

  curated relation (hand-written "related" list)   strongest signal
  same category (e.g. both are fried snacks)
  same cuisine, same meal role
  ingredient overlap (Jaccard)
  macro-profile similarity (cosine of calorie shares from protein/carbs/fat)

Nutrition tags ("High Protein", "Lighter Option") are only attached when the
per-serving numbers in the nutrition table actually support the comparison.
Works fully offline from the bundled JSON files.
"""
import math
from typing import Dict, List, Optional

from app.models.schemas import Recommendation
from app.services.catalog import Catalog
from app.services.nutrition import NutritionService

MIN_SCORE = 3.0
FALLBACK_MIN_SCORE = 1.5


class Recommender:
    def __init__(self, catalog: Catalog, nutrition: NutritionService):
        self.catalog = catalog
        self.nutrition = nutrition

    # -------------------------------------------------------------- helpers
    def _macro_vec(self, key: str) -> Optional[List[float]]:
        e = self.nutrition.local.get(key)
        if not e:
            return None
        v = [4 * e["protein_g"], 4 * e["carbs_g"], 9 * e["fat_g"]]
        n = math.sqrt(sum(x * x for x in v))
        return [x / n for x in v] if n else None

    def _serving(self, key: str) -> Optional[Dict[str, float]]:
        e = self.nutrition.local.get(key)
        if not e:
            return None
        f = e["serving_g"] / 100
        return {"kcal": e["calories"] * f, "protein": e["protein_g"] * f,
                "grams": e["serving_g"], "label": e["serving_label"]}

    def _score(self, base: str, cand: str) -> float:
        b, c = self.catalog.meta[base], self.catalog.meta[cand]
        s = 0.0
        if cand in b["related"]:
            s += 5.0 - 0.3 * b["related"].index(cand)
        if base in c["related"]:
            s += 1.5
        if b["category"] == c["category"]:
            s += 3.0
        if b["cuisine"] == c["cuisine"] and b["cuisine"] != "International":
            s += 1.5
        if b["role"] == c["role"]:
            s += 1.0
        a, d = set(b["ingredients"]), set(c["ingredients"])
        if a | d:
            s += 2.0 * len(a & d) / len(a | d)
        vb, vc = self._macro_vec(base), self._macro_vec(cand)
        if vb and vc:
            s += 1.5 * sum(x * y for x, y in zip(vb, vc))
        return s

    # --------------------------------------------------------------- public
    def recommend(self, base_key: str, limit: int = 6) -> List[Recommendation]:
        if base_key not in self.catalog.meta:
            return []
        scored = sorted(((self._score(base_key, k), k) for k in self.catalog.meta if k != base_key),
                        reverse=True)
        chosen = [(s, k) for s, k in scored if s >= MIN_SCORE][:limit]
        if len(chosen) < 4:
            chosen = [(s, k) for s, k in scored if s >= FALLBACK_MIN_SCORE][:max(4, len(chosen))]
        return [self._build(base_key, k, s) for s, k in chosen]

    def _build(self, base_key: str, cand: str, score: float) -> Recommendation:
        b, c = self.catalog.meta[base_key], self.catalog.meta[cand]
        bs, cs = self._serving(base_key), self._serving(cand)
        curated = cand in b["related"] or base_key in c["related"]
        same_cat = b["category"] == c["category"]
        same_cuisine = b["cuisine"] == c["cuisine"] and b["cuisine"] != "International"
        same_role = b["role"] == c["role"]
        cat_txt = c["category"].replace("_", " ")

        if same_cat or curated:
            relation = "Similar Dish"
            why = (f"Also a {cat_txt} dish" if same_cat else f"Commonly paired with or compared to {b['display_name']}")
        elif same_cuisine:
            relation = "Same Cuisine"
            why = f"Another {c['cuisine']} dish"
        else:
            relation = "Alternative"
            why = f"A different {c['role']} option" if same_role else f"A related {c['role']} option"
        if same_cuisine and relation == "Similar Dish":
            why += f" from the same cuisine ({c['cuisine']})"

        tags: List[str] = []
        comparable = same_role or same_cat
        if bs and cs and comparable:
            if cs["protein"] >= 1.25 * bs["protein"] and cs["protein"] >= 10:
                tags.append("High Protein")
            if cs["kcal"] <= 0.75 * bs["kcal"]:
                tags.append("Lighter Option")
        if bs and cs:
            why += (f". About {cs['kcal']:.0f} kcal per typical serving ({cs['label']}) "
                    f"versus roughly {bs['kcal']:.0f} kcal for {b['display_name']}")
        return Recommendation(
            food=self.catalog.info(cand), relation=relation, nutrition_tags=tags,
            reason=why + ".", serving_label=cs["label"] if cs else None,
            serving_grams=cs["grams"] if cs else None,
            calories_per_serving=round(cs["kcal"]) if cs else None,
            protein_g_per_serving=round(cs["protein"], 1) if cs else None,
            score=round(score, 2))
