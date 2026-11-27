import logging
import time
from typing import Optional

from fastapi import APIRouter, File, Query, Request, UploadFile

from app.config import get_settings
from app.models.schemas import (AnalyzeResponse, FoodInfo, FoodsResponse, HealthResponse,
                                NutritionPayload, Prediction, RecommendationsResponse)
from app.services import preprocessing
from app.utils.errors import AppError

router = APIRouter(prefix="/api")
log = logging.getLogger("nutrivision.api")
VERSION = "1.0.0"


def _state(request: Request):
    return request.app.state


@router.get("/health", response_model=HealthResponse)
def health(request: Request):
    s = _state(request)
    c = s.classifier
    return HealthResponse(
        status="ok" if c.loaded else "degraded", model_loaded=c.loaded, model_error=c.error,
        num_classes=len(c.labels) or None, input_size=get_settings().input_size,
        embedded_preprocessing=c.embedded_preprocessing, usda_enabled=s.nutrition.usda_enabled,
        version=VERSION)


@router.get("/foods", response_model=FoodsResponse)
def foods(request: Request):
    cat = _state(request).catalog
    cls, ref = cat.list_items(True), cat.list_items(False)
    return FoodsResponse(count=len(cls), foods=cls, reference_count=len(ref), reference_foods=ref)


def _resolve(request: Request, name: str) -> str:
    key = _state(request).catalog.resolve(name)
    if key is None:
        raise AppError(404, "unknown_food", f"We don't have information about “{name}” yet.")
    return key


@router.get("/nutrition/{food_name}", response_model=NutritionPayload)
def nutrition(request: Request, food_name: str,
              serving_g: Optional[float] = Query(None, gt=0, le=2000,
                                                 description="Serving size in grams (1-2000).")):
    key = _resolve(request, food_name)
    payload = _state(request).nutrition.get_payload(key, grams=serving_g)
    if payload is None:
        raise AppError(404, "no_nutrition_data", "Nutrition data is not available for this food.")
    return payload


@router.get("/recommendations/{food_name}", response_model=RecommendationsResponse)
def recommendations(request: Request, food_name: str, limit: int = Query(6, ge=1, le=12)):
    s = _state(request)
    key = _resolve(request, food_name)
    return RecommendationsResponse(food=s.catalog.info(key),
                                   recommendations=s.recommender.recommend(key, limit))


@router.post("/analyze", response_model=AnalyzeResponse)
def analyze(request: Request, image: UploadFile = File(..., description="Food photo (JPEG/PNG/WebP)")):
    t0 = time.perf_counter()
    settings, s = get_settings(), _state(request)
    if not s.classifier.loaded:
        from app.utils.errors import ModelUnavailableError
        raise ModelUnavailableError(s.classifier.error or "")

    # Read at most limit+1 bytes so oversized uploads are rejected without buffering them all.
    data = image.file.read(settings.max_upload_bytes + 1)
    img = preprocessing.load_image(data, settings)
    batch = preprocessing.to_model_input(img, settings)
    probs = s.classifier.predict(batch)

    top = [Prediction(label=l, display_name=s.catalog.display_name(l), confidence=round(p, 4),
                      confidence_percent=round(p * 100, 1))
           for l, p in s.classifier.top_k(probs, settings.top_k)]
    best = top[0]
    uncertain = best.confidence < settings.low_confidence_threshold
    warnings = []
    if uncertain:
        warnings.append("Food identification is uncertain. Please try another image with "
                        "clearer lighting and a closer view.")
    elif len(top) > 1 and best.confidence - top[1].confidence < 0.10:
        warnings.append(f"This looks similar to {top[1].display_name}. Check the top predictions below.")

    info = s.catalog.info(best.label)
    payload = s.nutrition.get_payload(best.label)
    if payload is None:
        warnings.append("Nutrition data is not available for this food.")
    recs = s.recommender.recommend(best.label)
    if any("USDA lookup was unavailable" in n for n in (payload.notes if payload else [])):
        warnings.append("USDA lookup unavailable; showing approximate bundled values.")
    ms = int((time.perf_counter() - t0) * 1000)
    log.info("analyze ok: %s %.2f in %d ms", best.label, best.confidence, ms)  # no image data logged
    return AnalyzeResponse(prediction=best, is_uncertain=uncertain, top_predictions=top, food=info,
                           nutrition=payload, recommendations=recs, warnings=warnings,
                           image={"width": img.width, "height": img.height}, processing_ms=ms)
