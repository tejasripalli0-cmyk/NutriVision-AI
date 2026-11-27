"""Image validation and preprocessing.

IMPORTANT - why there is no "/ 255" here:
The uploaded NutriVision_AI.keras contains an EfficientNetB0 backbone whose first
layers are `Rescaling(1/255)` and `Normalization` (ImageNet mean/std). The model
therefore expects RAW pixel values in the 0-255 range. Dividing by 255 in the
backend would apply the scaling twice and silently wreck the predictions.
"""
import io
from typing import Tuple

import numpy as np
from PIL import Image, ImageOps, UnidentifiedImageError

from app.config import Settings
from app.utils.errors import AppError

ALLOWED_FORMATS = {"JPEG", "PNG", "WEBP"}
# Food-101 images are at most 512 px on the long side. Very large phone photos are
# first shrunk (anti-aliased) to that range so they look like the training data.
PRESHRINK_LONG_SIDE = 512


def load_image(data: bytes, settings: Settings) -> Image.Image:
    if not data:
        raise AppError(400, "empty_file", "The uploaded file is empty. Please choose an image.")
    if len(data) > settings.max_upload_bytes:
        raise AppError(413, "file_too_large",
                       f"The image is larger than {settings.max_upload_mb:g} MB. "
                       "Please upload a smaller image.")
    Image.MAX_IMAGE_PIXELS = settings.max_image_pixels
    try:
        probe = Image.open(io.BytesIO(data))
        probe.verify()  # integrity check; invalidates the handle
        img = Image.open(io.BytesIO(data))
        fmt = img.format
        if fmt not in ALLOWED_FORMATS:
            raise AppError(415, "unsupported_format",
                           "Unsupported image type. Please upload a JPEG, PNG or WebP image.")
        img.load()
    except AppError:
        raise
    except (UnidentifiedImageError, OSError, SyntaxError, ValueError, Image.DecompressionBombError):
        raise AppError(400, "invalid_image",
                       "This file could not be read as an image. It may be corrupted.")
    img = ImageOps.exif_transpose(img)  # phone photos carry rotation in EXIF
    if min(img.size) < settings.min_image_side:
        raise AppError(422, "image_too_small",
                       f"The image is too small ({img.width}x{img.height}). "
                       f"Use an image of at least {settings.min_image_side}px per side.")
    return _to_rgb(img)


def _to_rgb(img: Image.Image) -> Image.Image:
    if img.mode in ("RGBA", "LA") or (img.mode == "P" and "transparency" in img.info):
        rgba = img.convert("RGBA")
        bg = Image.new("RGB", rgba.size, (255, 255, 255))
        bg.paste(rgba, mask=rgba.split()[-1])
        return bg
    return img.convert("RGB")


def to_model_input(img: Image.Image, settings: Settings) -> np.ndarray:
    """Returns a float32 array shaped (1, 224, 224, 3) with values in 0-255."""
    import keras  # lazy: keeps validation importable without TensorFlow

    size = settings.input_size
    if settings.resize_mode == "crop":
        img = ImageOps.fit(img, (size * 2, size * 2), Image.BILINEAR)
    long_side = max(img.size)
    if long_side > PRESHRINK_LONG_SIDE:
        scale = PRESHRINK_LONG_SIDE / long_side
        img = img.resize((max(1, round(img.width * scale)), max(1, round(img.height * scale))),
                         Image.LANCZOS)
    arr = np.asarray(img, dtype="float32")[None, ...]
    # Same bilinear, non-antialiased resize keras' image_dataset_from_directory uses.
    out = keras.ops.image.resize(arr, (size, size), interpolation="bilinear",
                                 antialias=False, data_format="channels_last")
    return np.asarray(keras.ops.convert_to_numpy(out), dtype="float32")


def image_size(img: Image.Image) -> Tuple[int, int]:
    return img.size
