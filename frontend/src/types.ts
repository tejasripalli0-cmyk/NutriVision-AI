export interface Nutrients {
  calories: number; protein_g: number; carbs_g: number; fat_g: number;
  saturated_fat_g: number | null; fiber_g: number | null; sugar_g: number | null;
  sodium_mg: number | null; cholesterol_mg: number | null;
}
export interface Serving { grams: number; label: string; is_estimate: boolean }
export interface Macros {
  protein_kcal: number; carbs_kcal: number; fat_kcal: number; total_kcal_from_macros: number;
  protein_pct: number; carbs_pct: number; fat_pct: number;
}
export interface NutritionPayload {
  food_key: string; display_name: string; source: string; source_note: string;
  per_100g: Nutrients; serving: Serving; per_serving: Nutrients; macros: Macros; notes: string[];
}
export interface FoodInfo {
  key: string; display_name: string; cuisine: string; category: string; role: string;
  description: string; ingredients: string[]; classifiable: boolean;
}
export interface Recommendation {
  food: FoodInfo; relation: string; nutrition_tags: string[]; reason: string;
  serving_label: string | null; serving_grams: number | null;
  calories_per_serving: number | null; protein_g_per_serving: number | null; score: number;
}
export interface Prediction { label: string; display_name: string; confidence: number; confidence_percent: number }
export interface AnalyzeResponse {
  prediction: Prediction; is_uncertain: boolean; top_predictions: Prediction[];
  food: FoodInfo | null; nutrition: NutritionPayload | null; recommendations: Recommendation[];
  warnings: string[]; image: { width: number; height: number }; processing_ms: number;
}
export interface FoodListItem { key: string; display_name: string; cuisine: string; category: string; classifiable: boolean }
export interface FoodsResponse { count: number; foods: FoodListItem[]; reference_count: number; reference_foods: FoodListItem[] }
export interface Health { status: string; model_loaded: boolean; model_error: string | null; num_classes: number | null; usda_enabled: boolean }

/** An image chosen by the user (uploaded or captured) waiting to be analyzed. */
export interface ImageSource { blob: Blob; name: string; url: string }
