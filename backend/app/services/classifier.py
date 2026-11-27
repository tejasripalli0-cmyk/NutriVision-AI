"""Loads the trained Keras model once and runs inference."""
import json
import logging
import os
import threading
from pathlib import Path
from typing import List, Optional

import numpy as np

from app.config import Settings
from app.utils.errors import ModelUnavailableError

log = logging.getLogger("nutrivision.classifier")


class FoodClassifier:
    def __init__(self, settings: Settings):
        self.settings = settings
        self.model = None
        self.labels: List[str] = []
        self.error: Optional[str] = None
        self.embedded_preprocessing: Optional[bool] = None
        self._lock = threading.Lock()  # Keras models are not guaranteed thread-safe

    @property
    def loaded(self) -> bool:
        return self.model is not None

    def load(self) -> None:
        """Load model + labels. Never raises: failures are stored in self.error so the
        API can start and report a clear message from /api/health."""
        try:
            os.environ.setdefault("TF_CPP_MIN_LOG_LEVEL", "2")
            self.labels = self._load_labels(self.settings.labels_path)
            model_path = Path(self.settings.model_path)
            if not model_path.exists():
                raise FileNotFoundError(f"Model file not found: {model_path}")
            import keras

            model = keras.saving.load_model(str(model_path), compile=False)
            size = self.settings.input_size
            in_shape = tuple(model.input_shape)
            if in_shape[1:3] != (size, size):
                raise ValueError(f"Model expects input {in_shape}, backend is configured for {size}x{size}.")
            out_dim = int(model.output_shape[-1])
            if out_dim != len(self.labels):
                raise ValueError(
                    f"Label mismatch: the model outputs {out_dim} classes but "
                    f"food_labels.json has {len(self.labels)} entries. Refusing to map "
                    "predictions to the wrong labels.")
            self.embedded_preprocessing = _has_embedded_preprocessing(model)
            if not self.embedded_preprocessing:
                log.warning("No Rescaling/Normalization layer found inside the model; "
                            "inputs are still sent as 0-255 floats.")
            model(np.zeros((1, size, size, 3), dtype="float32"), training=False)  # warm-up
            self.model = model
            self.error = None
            log.info("Model loaded: %s classes, input %s, embedded preprocessing=%s",
                     out_dim, in_shape, self.embedded_preprocessing)
        except Exception as exc:  # noqa: BLE001 - reported via health endpoint
            self.model = None
            self.error = f"{type(exc).__name__}: {exc}"
            log.error("Model failed to load: %s", self.error)

    @staticmethod
    def _load_labels(path: Path) -> List[str]:
        if not Path(path).exists():
            raise FileNotFoundError(f"Labels file not found: {path}")
        labels = json.loads(Path(path).read_text(encoding="utf-8"))
        if not isinstance(labels, list) or not all(isinstance(x, str) for x in labels):
            raise ValueError("food_labels.json must be a JSON list of strings.")
        if len(set(labels)) != len(labels):
            raise ValueError("food_labels.json contains duplicate labels.")
        return labels

    def predict(self, batch: np.ndarray) -> np.ndarray:
        """batch: (1,224,224,3) float32 in 0-255. Returns the probability vector."""
        if not self.loaded:
            raise ModelUnavailableError(self.error or "")
        with self._lock:
            probs = self.model(batch, training=False)
        probs = np.asarray(probs)[0].astype("float64")
        if probs.shape[0] != len(self.labels) or not np.isfinite(probs).all():
            raise ModelUnavailableError("model returned an invalid output")
        return probs

    def top_k(self, probs: np.ndarray, k: int):
        idx = np.argsort(probs)[::-1][:k]
        return [(self.labels[i], float(probs[i])) for i in idx]


def _has_embedded_preprocessing(model) -> bool:
    def walk(layer) -> bool:
        if layer.__class__.__name__ in ("Rescaling", "Normalization"):
            return True
        return any(walk(sub) for sub in getattr(layer, "layers", []) or [])
    return walk(model)
