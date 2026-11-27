"""Backend tests. They load the REAL model from ../model (takes a few seconds).

Run from backend/:  pytest -q
"""
import io
import os

os.environ.setdefault("TF_CPP_MIN_LOG_LEVEL", "3")

import numpy as np
import pytest
from fastapi.testclient import TestClient
from PIL import Image

from app.main import app


@pytest.fixture(scope="module")
def client():
    with TestClient(app) as c:
        yield c


def png_bytes(size=(256, 256), mode="RGB", color=(180, 120, 60), fmt="PNG"):
    buf = io.BytesIO()
    Image.new(mode, size, color).save(buf, fmt)
    return buf.getvalue()


def post(client, data, name="food.png", ctype="image/png"):
    return client.post("/api/analyze", files={"image": (name, data, ctype)})


def test_health_reports_model(client):
    j = client.get("/api/health").json()
    assert j["model_loaded"] is True and j["num_classes"] == 101
    assert j["embedded_preprocessing"] is True


def test_label_mapping_matches_model(client):
    clf = client.app.state.classifier
    assert len(clf.labels) == clf.model.output_shape[-1] == 101


def test_preprocessing_keeps_raw_0_255_range():
    from app.config import get_settings
    from app.services.preprocessing import load_image, to_model_input
    arr = to_model_input(load_image(png_bytes(color=(250, 250, 250)), get_settings()), get_settings())
    assert arr.shape == (1, 224, 224, 3) and arr.max() > 200  # NOT divided by 255


def test_foods_endpoint(client):
    j = client.get("/api/foods").json()
    assert j["count"] == 101 and j["reference_count"] > 0


def test_every_label_has_nutrition_and_recommendations(client):
    for label in client.app.state.classifier.labels:
        n = client.get(f"/api/nutrition/{label}")
        assert n.status_code == 200, label
        r = client.get(f"/api/recommendations/{label}").json()["recommendations"]
        assert 4 <= len(r) <= 6, (label, len(r))
        assert all(x["food"]["key"] != label for x in r)


def test_nutrition_scaling_and_validation(client):
    base = client.get("/api/nutrition/pizza?serving_g=100").json()["per_serving"]["calories"]
    double = client.get("/api/nutrition/pizza?serving_g=200").json()["per_serving"]["calories"]
    assert double == pytest.approx(2 * base, abs=0.2)
    assert client.get("/api/nutrition/pizza?serving_g=0").status_code == 422
    assert client.get("/api/nutrition/pizza?serving_g=99999").status_code == 422
    assert client.get("/api/nutrition/nonexistent_dish").status_code == 404


def test_name_normalisation(client):
    assert client.get("/api/nutrition/Apple Pie").status_code == 200
    assert client.get("/api/nutrition/apple-pie").status_code == 200


def test_recommendation_relevance(client):
    keys = [r["food"]["key"] for r in client.get("/api/recommendations/samosa").json()["recommendations"]]
    assert "pakora" in keys and "kachori" in keys
    keys = [r["food"]["key"] for r in client.get("/api/recommendations/ice_cream").json()["recommendations"]]
    assert "frozen_yogurt" in keys


def test_analyze_success_shape(client):
    r = post(client, png_bytes())
    assert r.status_code == 200
    j = r.json()
    assert len(j["top_predictions"]) == 5
    assert j["prediction"]["label"] == j["top_predictions"][0]["label"]
    assert sum(p["confidence"] for p in j["top_predictions"]) <= 1.0001
    assert j["nutrition"]["per_serving"]["calories"] > 0
    assert j["nutrition"]["serving"]["is_estimate"] is True
    assert j["processing_ms"] >= 0


def test_analyze_rgba_and_webp(client):
    assert post(client, png_bytes(mode="RGBA", color=(10, 200, 30, 90))).status_code == 200
    assert post(client, png_bytes(fmt="WEBP"), "a.webp", "image/webp").status_code == 200


@pytest.mark.parametrize("data,status,code", [
    (b"", 400, "empty_file"),
    (b"definitely not an image", 400, "invalid_image"),
    (b"\xff\xd8" + b"0" * (9 * 1024 * 1024), 413, "file_too_large"),
    (png_bytes(size=(10, 10)), 422, "image_too_small"),
    (png_bytes(fmt="GIF"), 415, "unsupported_format"),
])
def test_analyze_rejects_bad_uploads(client, data, status, code):
    r = post(client, data)
    assert r.status_code == status and r.json()["error"]["code"] == code


def test_missing_file(client):
    assert client.post("/api/analyze").status_code == 422


def test_cors_allows_vite_origin(client):
    r = client.options("/api/health", headers={"Origin": "http://localhost:5173",
                                               "Access-Control-Request-Method": "GET"})
    assert r.headers.get("access-control-allow-origin") == "http://localhost:5173"


def test_label_mismatch_is_reported(tmp_path, monkeypatch):
    from app.config import Settings
    from app.services.classifier import FoodClassifier
    bad = tmp_path / "labels.json"
    bad.write_text('["a","b","c"]')
    clf = FoodClassifier(Settings(labels_path=bad))
    clf.load()
    assert not clf.loaded and "Label mismatch" in clf.error
