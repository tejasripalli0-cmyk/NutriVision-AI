"""Pydantic response models (the public API contract)."""
from typing import Dict, List, Optional

from pydantic import BaseModel


class Nutrients(BaseModel):
    calories: float
    protein_g: float
    carbs_g: float
    fat_g: float
    saturated_fat_g: Optional[float] = None
    fiber_g: Optional[float] = None
    sugar_g: Optional[float] = None
    sodium_mg: Optional[float] = None
    cholesterol_mg: Optional[float] = None


class Serving(BaseModel):
    grams: float
    label: str
    is_estimate: bool = True


class Macros(BaseModel):
    """Calories contributed by each macro using 4/4/9 kcal per gram."""
    protein_kcal: float
    carbs_kcal: float
    fat_kcal: float
    total_kcal_from_macros: float
    protein_pct: float
    carbs_pct: float
    fat_pct: float


class NutritionPayload(BaseModel):
    food_key: str
    display_name: str
    source: str  # "local_approximate" | "usda_fooddata_central"
    source_note: str
    per_100g: Nutrients
    serving: Serving
    per_serving: Nutrients
    macros: Macros
    notes: List[str] = []


class FoodInfo(BaseModel):
    key: str
    display_name: str
    cuisine: str
    category: str
    role: str
    description: str
    ingredients: List[str]
    classifiable: bool


class Recommendation(BaseModel):
    food: FoodInfo
    relation: str  # Similar Dish | Same Cuisine | Alternative
    nutrition_tags: List[str] = []  # High Protein | Lighter Option
    reason: str
    serving_label: Optional[str] = None
    serving_grams: Optional[float] = None
    calories_per_serving: Optional[float] = None
    protein_g_per_serving: Optional[float] = None
    score: float


class Prediction(BaseModel):
    label: str
    display_name: str
    confidence: float
    confidence_percent: float


class AnalyzeResponse(BaseModel):
    prediction: Prediction
    is_uncertain: bool
    top_predictions: List[Prediction]
    food: Optional[FoodInfo] = None
    nutrition: Optional[NutritionPayload] = None
    recommendations: List[Recommendation] = []
    warnings: List[str] = []
    image: Dict[str, int]
    processing_ms: int


class HealthResponse(BaseModel):
    status: str
    model_loaded: bool
    model_error: Optional[str] = None
    num_classes: Optional[int] = None
    input_size: Optional[int] = None
    embedded_preprocessing: Optional[bool] = None
    usda_enabled: bool
    version: str


class FoodListItem(BaseModel):
    key: str
    display_name: str
    cuisine: str
    category: str
    classifiable: bool


class FoodsResponse(BaseModel):
    count: int
    foods: List[FoodListItem]
    reference_count: int
    reference_foods: List[FoodListItem]


class RecommendationsResponse(BaseModel):
    food: FoodInfo
    recommendations: List[Recommendation]
