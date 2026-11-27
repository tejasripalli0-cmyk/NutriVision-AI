# NutriVision AI

Food recognition and nutrition intelligence. Upload or capture a photo of a dish; a trained Keras
model identifies it (101 Food-101 categories), and the app shows estimated nutrition for a serving,
interactive charts, and related dishes to explore.

```
Browser (React + Vite + TypeScript)  ──/api──▶  FastAPI  ──▶  NutriVision_AI.keras  (loaded once)
   upload / camera / charts                      │──▶ nutrition lookup (local table, optional USDA)
                                                 └──▶ recommender (local metadata)
```

## Features

- **Two input methods**: drag-and-drop / browse upload (JPEG, PNG, WebP) and live camera capture via `getUserMedia`, each with preview, replace/remove or retake.
- **Real inference**: your trained model runs in the backend. No predictions are hardcoded or simulated; if the backend fails the UI shows an error rather than a result.
- **Top-5 predictions** with confidence, and an explicit warning when confidence is low (< 50 %) or two classes are close.
- **Nutrition dashboard**: calories, protein, carbs, fat, fiber, sugar (+ saturated fat, sodium, cholesterol), serving selector (100 g / 150 g / 200 g / 1 serving / custom grams) that rescales every value and chart.
- **Three charts** (Recharts): macro-calorie donut, grams-per-nutrient bars, and a stacked calorie breakdown reconciled against the listed calories.
- **Recommendations** (4–6 per dish) from category, cuisine, ingredients, curated relations and macro-profile similarity, with honest tags (*Similar Dish*, *Same Cuisine*, *Alternative*, *High Protein*, *Lighter Option*). Click a card to see that dish's nutrition.
- **Nutrition Insights** page: glossary + searchable browser of all 136 dishes in the database.
- Floating, original SVG illustrations of Indian dishes (biryani, dosa, idli, samosa, paneer, roti, gulab jamun, jalebi, vada, chole, pav bhaji, pani puri, ladoo, thali). Slow drift animation, disabled for `prefers-reduced-motion`, hidden on small screens.

## Project structure

```
NutriVision-AI/
├── model/
│   ├── NutriVision_AI.keras        your trained model (unchanged)
│   └── food_labels.json            101 class labels, index == model output index
├── backend/
│   ├── app/
│   │   ├── main.py                 app factory, startup model load, error handlers, CORS
│   │   ├── config.py               settings (env / .env)
│   │   ├── api/routes.py           /api endpoints
│   │   ├── models/schemas.py       Pydantic response models
│   │   ├── services/
│   │   │   ├── classifier.py       model + label loading, validation, thread-safe inference
│   │   │   ├── preprocessing.py    image validation + preprocessing
│   │   │   ├── nutrition.py        local table + optional USDA lookup, serving scaling
│   │   │   ├── recommender.py      scoring + explanations
│   │   │   └── catalog.py          food metadata
│   │   ├── data/                   nutrition.json, food_metadata.json
│   │   └── utils/                  errors, text helpers
│   ├── scripts/build_food_data.py  editable source table → regenerates the two JSON files
│   ├── tests/test_api.py           pytest suite (uses the real model)
│   ├── requirements.txt  requirements-dev.txt  .env.example
├── frontend/
│   ├── src/{components,pages,hooks,services,utils,styles}
│   ├── package.json  vite.config.ts  tailwind.config.js  tsconfig.json
└── README.md
```

## How the model is integrated (important)

Inspecting `NutriVision_AI.keras` showed an **EfficientNetB0** backbone that already contains
`Rescaling(1/255)` and ImageNet `Normalization` layers, followed by `Dense(101, softmax)`
(input `224×224×3`, output 101). Therefore:

- The backend feeds **raw 0–255 float pixels**. It deliberately does **not** divide by 255 (that would scale twice).
- Resizing uses `keras.ops.image.resize` (bilinear, no antialias, aspect ratio not preserved), the same operation as Keras' `image_dataset_from_directory`. Very large photos are first shrunk to ≤ 512 px on the long side (Food-101's native size). I could not see your training script, so if you trained with a different resize/crop policy, set `RESIZE_MODE=crop` or adjust `preprocessing.py`.
- EXIF orientation is applied, RGBA/palette images are flattened onto white, and the model is called with `training=False`.
- At startup the backend checks that the model's output size equals the number of labels. On mismatch it refuses to predict and reports the reason on `/api/health` instead of silently mislabelling.
- The model is loaded **once** at startup, warmed up, and reused (guarded by a lock). CPU only.

## Prerequisites

- **Python 3.10–3.12** (TensorFlow 2.20+ wheels; 3.11 or 3.12 recommended)
- **Node.js 18+** (20 LTS recommended) and npm
- ~1.5 GB free disk for TensorFlow; no GPU required

## Setup and run (Windows PowerShell)

Open **two** PowerShell windows.

**1. Backend** (from the project root):

```powershell
cd backend
python -m venv venv
# If activation is blocked:  Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
venv\Scripts\activate
pip install -r requirements.txt
copy .env.example .env          # optional; everything has defaults
uvicorn app.main:app --reload
```

Wait for the log line `Model loaded: 101 classes ...`, then check <http://127.0.0.1:8000/api/health>.
Interactive API docs: <http://127.0.0.1:8000/docs>.

**2. Frontend**:

```powershell
cd frontend
npm install
npm run dev
```

Open **http://localhost:5173**. Use `localhost` (not a LAN IP) so the browser allows camera access; browsers require HTTPS or localhost for the camera.

### Linux / macOS

```bash
cd backend && python3 -m venv venv && source venv/bin/activate
pip install -r requirements.txt && cp .env.example .env
uvicorn app.main:app --reload
# second terminal
cd frontend && npm install && npm run dev
```

The model files live in `model/` and are found automatically (`MODEL_PATH` / `LABELS_PATH` override this).

## Environment variables (`backend/.env`)

| Variable | Default | Purpose |
|---|---|---|
| `USDA_API_KEY` | empty | Optional USDA FoodData Central key. Without it the bundled table is used. |
| `CORS_ORIGINS` | `http://localhost:5173,http://127.0.0.1:5173` | Allowed browser origins. |
| `MAX_UPLOAD_MB` | `8` | Upload size limit. |
| `LOW_CONFIDENCE_THRESHOLD` | `0.50` | Below this the UI shows the “uncertain” warning. |
| `MODEL_PATH`, `LABELS_PATH` | `../model/...` | Override model locations. |
| `RESIZE_MODE` | `squash` | `squash` or `crop` (see model section). |

Frontend (optional): `VITE_BACKEND_URL` (dev proxy target, default `http://127.0.0.1:8000`) and `VITE_API_BASE_URL` (absolute API origin for production builds).

### Getting a USDA API key (optional, free)

1. Sign up at <https://fdc.nal.usda.gov/api-key-signup.html>.
2. Put the key in `backend/.env` as `USDA_API_KEY=...` and restart the backend.
3. `/api/health` will then report `usda_enabled: true`.

The key stays on the server and is never sent to the browser. If USDA is slow, down, or returns a match that is
implausible for the dish (calories differ > 50 % from the local reference), the app silently falls back to local data and notes it.

## API

| Method & path | Description |
|---|---|
| `GET /api/health` | Backend status, `model_loaded`, class count, embedded-preprocessing flag, `usda_enabled`. |
| `GET /api/foods` | The 101 recognizable dishes plus reference-only dishes (e.g. dosa). |
| `POST /api/analyze` | `multipart/form-data` with field `image`. Returns prediction, top-5, food metadata, nutrition (per 100 g and per serving), macro data, recommendations, warnings. |
| `GET /api/nutrition/{food_name}?serving_g=` | Nutrition for any dish in the database; `serving_g` in (0, 2000]. Accepts `apple_pie`, `apple-pie` or `Apple Pie`. |
| `GET /api/recommendations/{food_name}?limit=` | Recommendations for a dish. |

Errors are `{"error": {"code": "...", "message": "..."}}` with human-readable messages (400 empty/corrupt, 413 too large, 415 wrong type, 422 too small / bad parameter, 503 model unavailable). Stack traces stay in the server log; uploaded images are processed in memory and never written to disk.

## Nutrition data

- **Local fallback (default)**: `backend/app/data/nutrition.json`, 136 dishes (the 101 classes + 35 Indian/other dishes used for recommendations). Values are **approximate typical values per 100 g** compiled from commonly published USDA/IFCT-style references, rounded, with a typical serving per dish. They are **not laboratory-verified**, and I did not check them dish-by-dish against a live USDA query; treat them as ballpark figures. Edit `backend/scripts/build_food_data.py` and run `python scripts/build_food_data.py` to change the data (it also checks that every label has nutrition/metadata and that kcal roughly matches the macros).
- **USDA FoodData Central (optional)**: Survey (FNDDS) search by dish name, per-100 g values, cached in memory.
- Serving size is always an **estimate**; the model cannot weigh food from a photo.

## Recommendation logic

For a dish, every other dish is scored from: curated relation (strongest), same category, same cuisine, same meal role, ingredient overlap (Jaccard), and cosine similarity of the macro-calorie profile. The top 4–6 above a relevance threshold are returned. *High Protein* is only attached when per-serving protein is ≥ 1.25× and ≥ 10 g, and *Lighter Option* only when per-serving calories are ≤ 75 %, and only against comparable dishes (same category or meal role). Each card explains why it was suggested using the actual numbers.

## Tests

```powershell
cd backend
pip install -r requirements-dev.txt
pytest -q
```

18 tests cover model/label consistency, the 0–255 input range, every label having nutrition + 4–6 recommendations, scaling and validation, upload error cases, CORS, and the label-mismatch guard. Frontend: `npm run build` runs the TypeScript type check.

## Troubleshooting

| Symptom | Fix |
|---|---|
| “Can't reach the backend” banner | Start uvicorn (it needs ~5–15 s to load TensorFlow and the model). Port 8000 must be free. |
| `/api/health` shows `model_loaded: false` | Read `model_error`. Usual causes: model file missing from `model/`, or Keras older than 3.13 (`pip install -U tensorflow keras`). |
| Camera won't open | Use `http://localhost:5173`, allow the permission prompt, close other apps using the camera. Use the Upload tab as a fallback. |
| Fonts look different | Fonts load from Google Fonts; offline, system serif/sans fallbacks are used. |
| `pip install tensorflow` fails | Use a supported Python (3.10–3.12, 64-bit). On Linux you can use `tensorflow-cpu` for a smaller install. |
| PowerShell blocks `activate` | `Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass` |

## Limitations

- Only the 101 Food-101 dishes are recognized. Out-of-scope images (a bowl of fruit, a dosa) get matched to the closest-looking class, **sometimes with high confidence**; softmax confidence is not a guarantee of correctness. Dosa, biryani etc. appear only as recommendations / in the browser, not as recognition results.
- Nutrition values are approximate and serving size is assumed.
- Images are illustrations (original SVGs) and tinted category tiles; no photographs are bundled because I had no licensed food photography to include. Drop licensed images into `frontend/src/assets/` and extend `FoodTile.tsx` if you want photos.
- No user accounts, history or persistence by design.

## Deployment suggestions

Run the backend with `uvicorn app.main:app --host 0.0.0.0 --port 8000` (or gunicorn with a single uvicorn worker, since each worker loads its own copy of the model) behind a reverse proxy with HTTPS (needed for the camera on non-localhost hosts). Build the frontend with `npm run build`, serve `frontend/dist` from any static host or from the same proxy under `/`, forward `/api` to the backend (or set `VITE_API_BASE_URL` at build time and add the site to `CORS_ORIGINS`).
