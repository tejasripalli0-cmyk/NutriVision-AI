"""Application settings, loaded from environment variables / backend/.env."""
from functools import lru_cache
from pathlib import Path
from typing import List, Literal

from pydantic import field_validator
from pydantic_settings import BaseSettings, SettingsConfigDict

BACKEND_DIR = Path(__file__).resolve().parent.parent
PROJECT_DIR = BACKEND_DIR.parent
DATA_DIR = Path(__file__).resolve().parent / "data"


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=BACKEND_DIR / ".env", extra="ignore")

    # Model files (relative paths are resolved against the backend/ folder).
    model_path: Path = PROJECT_DIR / "model" / "NutriVision_AI.keras"
    labels_path: Path = PROJECT_DIR / "model" / "food_labels.json"
    input_size: int = 224

    # Upload validation
    max_upload_mb: float = 8.0
    min_image_side: int = 32
    max_image_pixels: int = 50_000_000

    # Prediction
    low_confidence_threshold: float = 0.50
    top_k: int = 5
    # "squash" matches keras image_dataset_from_directory (the usual training
    # pipeline); "crop" center-crops to a square first.
    resize_mode: Literal["squash", "crop"] = "squash"

    # Nutrition
    usda_api_key: str = ""
    usda_timeout_seconds: float = 4.0

    # CORS (comma separated)
    cors_origins: str = "http://localhost:5173,http://127.0.0.1:5173"

    @field_validator("model_path", "labels_path")
    @classmethod
    def _resolve(cls, v: Path) -> Path:
        return v if v.is_absolute() else (BACKEND_DIR / v).resolve()

    @property
    def cors_origin_list(self) -> List[str]:
        return [o.strip() for o in self.cors_origins.split(",") if o.strip()]

    @property
    def max_upload_bytes(self) -> int:
        return int(self.max_upload_mb * 1024 * 1024)


@lru_cache
def get_settings() -> Settings:
    return Settings()
