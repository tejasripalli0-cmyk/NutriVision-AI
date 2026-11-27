"""NutriVision AI backend entry point.  Run:  uvicorn app.main:app --reload"""
import logging
from contextlib import asynccontextmanager

from fastapi import FastAPI, Request
from fastapi.exceptions import RequestValidationError
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse

from app.api.routes import router
from app.config import get_settings
from app.services.catalog import get_catalog
from app.services.classifier import FoodClassifier
from app.services.nutrition import NutritionService
from app.services.recommender import Recommender
from app.utils.errors import AppError, app_error_handler

logging.basicConfig(level=logging.INFO, format="%(asctime)s %(levelname)s %(name)s: %(message)s")


@asynccontextmanager
async def lifespan(app: FastAPI):
    settings = get_settings()
    classifier = FoodClassifier(settings)
    classifier.load()  # loaded ONCE and reused by every request
    catalog = get_catalog()
    nutrition = NutritionService(settings)
    app.state.classifier = classifier
    app.state.catalog = catalog
    app.state.nutrition = nutrition
    app.state.recommender = Recommender(catalog, nutrition)
    yield


app = FastAPI(title="NutriVision AI", version="1.0.0", lifespan=lifespan)
app.add_middleware(CORSMiddleware, allow_origins=get_settings().cors_origin_list,
                   allow_methods=["GET", "POST"], allow_headers=["*"])
app.add_exception_handler(AppError, app_error_handler)


@app.exception_handler(RequestValidationError)
async def validation_handler(_: Request, exc: RequestValidationError):
    first = exc.errors()[0] if exc.errors() else {}
    loc = ".".join(str(x) for x in first.get("loc", []) if x != "query")
    msg = "No image was received. Please choose a food photo." if "image" in loc else \
        f"Invalid request value{(' for ' + loc) if loc else ''}. Please check the serving size or inputs."
    return JSONResponse(status_code=422, content={"error": {"code": "invalid_request", "message": msg}})


@app.exception_handler(Exception)
async def unhandled(_: Request, exc: Exception):
    logging.getLogger("nutrivision").exception("Unhandled error")  # stack trace stays in server logs
    return JSONResponse(status_code=500, content={"error": {
        "code": "internal_error", "message": "Something went wrong on our side. Please try again."}})


app.include_router(router)
