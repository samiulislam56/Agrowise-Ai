# AgroWise AI

A bilingual (Bangla/English) crop-recommendation application backed by the project's existing trained Random Forest model. Enter seven soil and climate measurements to get a model prediction across the 22 crop classes.

- **GitHub Pages frontend:** <https://samiulislam56.github.io/Agrowise-Ai/>
- **Vercel website:** <https://agrowise-ai-samiul56.vercel.app>
- **Repository:** <https://github.com/samiulislam56/Agrowise-Ai>
- **API:** deployed on Render's free web-service plan at <https://agrowise-ai-api.onrender.com>. Its health endpoint reports the trained Random Forest model ready.

The recommendation is an educational model prediction, not agronomic advice or a yield guarantee. Verify decisions with local agricultural experts.

## What is included

- Responsive bilingual dashboard, rotating locally bundled crop-photo carousel, dynamic crop results, input-based soil-range analysis, crop explorer, model performance, and feature-importance views in [`frontend/`](frontend/)
- A bilingual, scope-limited project assistant that uses verified local model/evaluation metadata, refuses unrelated questions, and does not send or store chat messages; it is not a generative LLM
- Flask JSON API in [`app.py`](app.py), loading the existing [`Model/crop_model.joblib`](Model/crop_model.joblib) without retraining
- Verified input-order metadata in [`Model/model_info.json`](Model/model_info.json) and notebook evaluation results in [`Model/evaluation_metrics.json`](Model/evaluation_metrics.json)
- 22 locally bundled crop images with their licenses and attributions in [`Docs/IMAGE_CREDITS.md`](Docs/IMAGE_CREDITS.md)
- Focused API and model-parity tests in [`tests/test_app.py`](tests/test_app.py)
- Original research notebook: [`Docs/242-16-009-crop-recommendation-system.ipynb`](Docs/242-16-009-crop-recommendation-system.ipynb)

The GitHub Pages workflow and Vercel build publish only the frontend, public model metadata, and evaluation metrics. They do **not** publish the serialized model, notebook, project PDF, or Python backend source.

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

The API rejects missing or unexpected fields, non-finite/non-numeric values, negative nutrient or rainfall values, temperature outside -30–60 °C, humidity outside 0–100%, and pH outside 0–14. Inputs outside the model's training range are allowed but returned with a warning.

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

## Deploy

### Vercel frontend

The production site is <https://agrowise-ai-samiul56.vercel.app>. The root-level [`vercel.json`](vercel.json) builds the static site with [`scripts/build-vercel.cjs`](scripts/build-vercel.cjs), copying `frontend/` and the public model metadata into `dist/`. The project is connected to this repository and deploys from `main` on Vercel's Hobby plan.

### GitHub Pages

The `Publish AgroWise AI to GitHub Pages` workflow deploys on pushes to `main`. It copies `frontend/` and only the two public JSON metadata files into the Pages artifact.

### Render API

The Render blueprint in [`render.yaml`](render.yaml) deploys the Flask API on the free plan. The live health endpoint is <https://agrowise-ai-api.onrender.com/api/health> and reports `model_ready: true`. `API_BASE` in [`frontend/assets/app.js`](frontend/assets/app.js) uses this API for hosted sites and the same-origin API during local development. `ALLOWED_ORIGINS` includes the GitHub Pages and Vercel production origins.

The free Render instance may sleep when idle, which can delay the first request while it wakes. The frontend shows the live API status and does not fabricate successful predictions when the backend is unavailable.

## Model results and limitations

The notebook reports a stratified 80/20 split (1,760 training and 440 test records). The Random Forest scored 438/440 correct (99.5455% test accuracy), macro F1 0.995452, and 5-fold training-set macro F1 0.993158. These are dataset-specific academic results and should not be read as field performance. Details and the Decision Tree comparison are available from the dashboard and [`Model/evaluation_metrics.json`](Model/evaluation_metrics.json).

## Project resources

- [Project notebook](Docs/242-16-009-crop-recommendation-system.ipynb)
- [Image credits and licenses](Docs/IMAGE_CREDITS.md)
- [Viva guide](Docs/VIVA_GUIDE.md)
- [Deployment guide](Docs/DEPLOYMENT_GUIDE.md)
- [Implementation progress](Docs/IMPLEMENTATION_PROGRESS.md)