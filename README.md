# AgroWise AI

A bilingual (Bangla/English) crop-recommendation application backed by the project's existing trained Random Forest model. Enter seven soil and climate measurements to get a model prediction across the 22 crop classes.

- **GitHub Pages frontend:** <https://samiulislam56.github.io/Agrowise-Ai/>
- **Vercel website:** <https://agrowise-ai-samiul56.vercel.app>
- **Repository:** <https://github.com/samiulislam56/Agrowise-Ai>
- **API:** deployed on Render's free web-service plan at <https://agrowise-ai-api.onrender.com>. Its health endpoint reports the trained Random Forest model ready.

The recommendation is an educational model prediction, not agronomic advice or a yield guarantee. Verify decisions with local agricultural experts.

## What is included

- Responsive bilingual dashboard with a five-scene agricultural hero slideshow, an animated seed-to-sprout SVG, live cards for the seven entered values, responsive navigation, soil-range analysis, crop explorer, and model metrics in [`frontend/`](frontend/)
- System-aware light/dark theme, persistent theme choice, mobile bottom navigation, back-to-top control, and installable PWA with an offline shell. Offline pages never claim to make predictions; the live model API is still required.
- A bilingual, backend-enforced, rule-based assistant that answers verified project questions and guides seven-field predictions through the same trained model; it is not a generative LLM and chat history is not stored
- Flask JSON API in [`app.py`](app.py), loading the existing [`Model/crop_model.joblib`](Model/crop_model.joblib) without retraining
- Verified input-order metadata in [`Model/model_info.json`](Model/model_info.json) and notebook evaluation results in [`Model/evaluation_metrics.json`](Model/evaluation_metrics.json)
- 22 locally bundled, resized JPEG crop images with their licenses and attributions in [`Docs/IMAGE_CREDITS.md`](Docs/IMAGE_CREDITS.md); cards load images as they approach the viewport
- Focused API and model-parity tests in [`tests/test_app.py`](tests/test_app.py)
- Original research notebook: [`Docs/242-16-009-crop-recommendation-system.ipynb`](Docs/242-16-009-crop-recommendation-system.ipynb)

The GitHub Pages workflow and Vercel build publish only the frontend, public model metadata, and evaluation metrics. They do **not** publish the serialized model, notebook, project PDF, or Python backend source.

The serialized artifact was verified against the notebook: `RandomForestClassifier`, 100 trees, `random_state=42`, seven features in API order, and 22 crop classes. Its SHA-256 is `DEA90E1BA9643C861282DF7427BF87287E26DBD3489C8F91E9D3FC212901BCF4`. It is not modified or retrained by the dashboard.

The seedling scene is a layered SVG with CSS path-draw, leaf-growth, and breeze animations. It is a lightweight 3D-inspired illustration, not a real-time 3D model.

## Run locally

Python 3.13.16 is the configured runtime; the saved model dependencies are pinned to scikit-learn 1.6.1.

```powershell
py -3.13 -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements-dev.txt
python app.py
```

Open <http://127.0.0.1:5000/>. To run the API test suite:

```powershell
python -m pytest -q
```

`requirements.txt` pins the production runtime. `requirements-dev.txt` adds pytest.

## API

- `GET /api/health` — model readiness; returns HTTP 503 if the artifact cannot be loaded
- `GET /api/model-info` — model classes, feature ranges, evaluation metrics, and feature importances
- `POST /api/predict` — accepts a JSON object with `N`, `P`, `K`, `temperature`, `humidity`, `ph`, and `rainfall`
- `POST /api/chat` — answers allowlisted model/system questions or collects prediction inputs and calls the same `validate_input()` and `recommend_crop()` path as `/api/predict`

The API rejects missing or unexpected fields, non-finite/non-numeric values, negative nutrient or rainfall values, temperature outside -30–60 °C, humidity outside 0–100%, and pH outside 0–14. Inputs outside the model's training range are allowed but returned with a warning.

API responses include `Cache-Control: no-store` and a `Server-Timing` duration. Request logs include endpoint, method, status, and duration, but not request bodies. Request bodies are limited to 16 KB; prediction and chat POSTs also use a best-effort per-client, per-endpoint, per-process limit of 120 requests/minute. Set `API_RATE_LIMIT_PER_MINUTE` to change it; `0` disables this in-process limit. It is not a substitute for an edge/WAF limit.

The Random Forest's class vote shares are computed with one `predict_proba()` traversal; the class at the maximum vote is returned. Focused tests compare the label with the unchanged artifact's direct `predict()` result across 42 representative inputs; 24 generated cases also compare the reported vote share with the artifact's probability output. The serialized model remains unchanged.

Example request:

```json
{
  "N": 94,
  "P": 45,
  "K": 42,
  "temperature": 24.5,
  "humidity": 81,
  "ph": 6.4,
  "rainfall": 210
}
```

### Chat API

Send a JSON request such as:

```json
{
  "message": "I want a crop prediction",
  "language": "en",
  "prediction_active": false,
  "prediction_inputs": {}
}
```

The response lists the missing feature names and prompts for values in the model's fixed order: `N`, `P`, `K`, `temperature`, `humidity`, `ph`, `rainfall`. Values may be sent together using labels (for example `N=94, P=45, ...`) or one at a time; the client echoes the partial `prediction_inputs` returned by the API, which the backend revalidates on every request. The backend never fills or guesses missing values. A complete response contains the same prediction object returned by `/api/predict`; the frontend also displays it in the main result card. Bengali and English intents are supported, and unrelated or instruction-override requests receive a fixed refusal. Chat text and partial state are not written to server-side storage or logs.

## Deploy

### Vercel frontend

The production site is <https://agrowise-ai-samiul56.vercel.app>. The root-level [`vercel.json`](vercel.json) builds the static site with [`scripts/build-vercel.cjs`](scripts/build-vercel.cjs), copying `frontend/` and the public model metadata into `dist/`. The project is connected to this repository and deploys from `main` on Vercel's Hobby plan.

### GitHub Pages

The `Publish AgroWise AI to GitHub Pages` workflow deploys on pushes to `main`. It copies `frontend/` and only the two public JSON metadata files into the Pages artifact.

### Render API

The Render blueprint in [`render.yaml`](render.yaml) deploys the Flask API on the free plan. The live health endpoint is <https://agrowise-ai-api.onrender.com/api/health> and reports `model_ready: true`. `API_BASE` in [`frontend/assets/app.js`](frontend/assets/app.js) uses this API for hosted sites and the same-origin API during local development. `ALLOWED_ORIGINS` includes the GitHub Pages and Vercel production origins.

The free Render instance may sleep when idle, which can delay the first request while it wakes. The frontend shows the live API status and does not fabricate successful predictions when the backend is unavailable.

## Themes, installation, and offline behavior

The default `System` theme follows the device's light/dark preference immediately, without a light-theme flash; users can select Light, Dark, or System in Settings. Only this preference is stored in browser local storage. The web app manifest, icons, offline page, and service worker use relative paths so the same frontend build works at the GitHub Pages `/Agrowise-Ai/` subpath and at the Vercel root. The worker caches the app shell and static GET assets, caches crop images as they are requested, and explicitly bypasses all `/api/` requests. Predictions and chat therefore remain online-only.

The frontend checks API readiness with a bounded retry and a preparing status for Render cold starts. It also uses the locally published model metadata rather than making a redundant live `/api/model-info` request at startup.

## Model results and limitations

The notebook reports a stratified 80/20 split (1,760 training and 440 test records). The Random Forest scored 438/440 correct (99.5455% test accuracy), macro F1 0.995452, and 5-fold training-set macro F1 0.993158. These are dataset-specific academic results and should not be read as field performance. Details and the Decision Tree comparison are available from the dashboard and [`Model/evaluation_metrics.json`](Model/evaluation_metrics.json).

## Project resources

- [Project notebook](Docs/242-16-009-crop-recommendation-system.ipynb)
- [Image credits and licenses](Docs/IMAGE_CREDITS.md)
- [Viva guide](Docs/VIVA_GUIDE.md)
- [Deployment guide](Docs/DEPLOYMENT_GUIDE.md)
- [Implementation progress](Docs/IMPLEMENTATION_PROGRESS.md)
- [Measured performance report](Docs/PERFORMANCE_REPORT.md)