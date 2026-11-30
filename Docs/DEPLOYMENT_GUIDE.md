# AgroWise AI deployment guide

The site has two parts: a static GitHub Pages frontend and a Flask prediction API. Pages cannot run Python or load the model artifact, so the API must be hosted separately. The included Render blueprint uses the free web-service plan; do not select a paid plan to follow these steps.

## GitHub Pages frontend

1. Push changes to the `main` branch.
2. Open the repository's **Actions** tab and check the `Publish AgroWise AI to GitHub Pages` run.
3. Wait for the deploy job to finish, then visit <https://samiulislam56.github.io/Agrowise-Ai/>.
4. The workflow publishes `frontend/`, `Model/model_info.json`, and `Model/evaluation_metrics.json`. It intentionally excludes the trained model, Python API source, notebook, and project PDF.

## Render API

The previously expected `https://agrowise-ai-api.onrender.com/api/health` URL returned HTTP 404 on 2026-11-30. This confirms that there is no deployed service at that hostname; the app code and saved model are available locally, but the live Pages site cannot predict until a real API is deployed and configured.

1. Sign in to Render and create a Blueprint instance from `samiulislam56/Agrowise-Ai`.
2. Review `render.yaml`. It requests a **free** Python web service and sets the health-check path to `/api/health`.
3. Set `ALLOWED_ORIGINS` to `https://samiulislam56.github.io` if it is not already set by the blueprint.
4. Deploy the service and wait for its first build. The free instance can take time to wake up after inactivity.
5. Open `https://<your-service-name>.onrender.com/api/health`. A healthy service returns JSON with `"model_ready": true`.
6. Set `API_BASE` at the top of `frontend/assets/app.js` to the verified HTTPS origin assigned by Render, then push the update. The Pages workflow will redeploy the frontend. The production API base is intentionally blank until a real service URL is verified.
7. Test a prediction from the website and confirm the result matches the model's sample in the README.

The project files prepare the Render service, but a public API is not considered deployed until a real Render build succeeds and the health and prediction endpoints are verified.

## Local development

From the repository root, create a Python 3.13 environment and install the pinned packages:

```powershell
py -3.13 -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements-dev.txt
python app.py
```

The local dashboard and API are available together at <http://127.0.0.1:5000/>. Run tests with:

```powershell
python -m pytest -q
```

## Troubleshooting

- **Health returns 503:** check the Render build logs and confirm that `Model/crop_model.joblib`, `Model/model_info.json`, and `Model/evaluation_metrics.json` are in the repository. The app logs model-load errors and does not substitute a fake prediction.
- **Browser reports a CORS error:** verify that `ALLOWED_ORIGINS` contains the exact Pages origin, without a trailing slash, then redeploy the API.
- **Pages still shows the previous site:** check that the latest workflow run completed successfully and that Pages is configured to deploy with GitHub Actions.
- **The service is waking up:** free services can sleep when idle. Wait for the health check to respond, then retry the prediction.
- **Prediction reports an input error:** check all seven exact field names and use finite numbers. Negative nutrient/rainfall readings, temperatures outside -30–60 °C, humidity outside 0–100%, and pH outside 0–14 are rejected.
