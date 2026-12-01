# AgroWise AI deployment guide

The site has a static frontend and a Flask prediction API. GitHub Pages and Vercel publish the frontend; Render hosts the API and saved model. The Render blueprint uses the free web-service plan.

## Vercel frontend

1. Import `samiulislam56/Agrowise-Ai` into Vercel using the repository root.
2. Keep the Hobby (free) plan.
3. Vercel uses [`vercel.json`](../vercel.json) and [`scripts/build-vercel.cjs`](../scripts/build-vercel.cjs) to publish `frontend/` plus the public model metadata in `dist/`.
4. The production URL is <https://agrowise-ai-samiul56.vercel.app>. Its origin is included in Render's `ALLOWED_ORIGINS`; verify the site can reach `/api/health` and submit a prediction.

## GitHub Pages frontend

1. Push changes to the `main` branch.
2. Open the repository's **Actions** tab and check the `Publish AgroWise AI to GitHub Pages` run.
3. Wait for the deploy job to finish, then visit <https://samiulislam56.github.io/Agrowise-Ai/>.
4. The workflow publishes `frontend/`, `Model/model_info.json`, and `Model/evaluation_metrics.json`. It intentionally excludes the trained model, Python API source, notebook, and project PDF.
5. The manifest, worker, icons, and offline page are copied with `frontend/`. Their relative URLs and `scope: "./"` support the repository subpath; confirm the browser's worker scope is `/Agrowise-Ai/` on Pages.
6. On a supported browser, use Settings → Install or its browser install control. The worker caches the app shell and requested static assets. Predictions and chat still need an online API; the offline page says so rather than showing a cached or fabricated result.

## Render API

The free Render service is deployed at <https://agrowise-ai-api.onrender.com>. Its `/api/health` endpoint reports `"model_ready": true`; `/api/predict` and the backend-enforced `/api/chat` use the saved model. The free instance may sleep when inactive, delaying its first request by 50 seconds or more. Chat messages and partial input state are processed in memory only and are not written to server-side storage or logs.

`ALLOWED_ORIGINS` contains the exact production origins for GitHub Pages and Vercel, without trailing slashes. The `/api/*` CORS rule permits JSON POST requests from both origins.

API responses are marked `no-store` and include an application `Server-Timing` measurement. Oversized JSON receives a structured 413 response. Prediction and chat POSTs have a best-effort process-local limit of 120 requests/minute per remote address and endpoint (`API_RATE_LIMIT_PER_MINUTE`); it is not distributed across workers and should not be treated as an edge security control.

After pushing a backend change, verify that the Render service is deployed from the new commit. The live `/api/health` response should include `Cache-Control: no-store` and `Server-Timing`; a successful health response alone can still come from the previous running revision. If Render does not start a deployment automatically, open the `agrowise-ai-api` service in Render and use **Manual Deploy → Deploy latest commit**, then verify `/api/health` and a sample `/api/predict`.

## Local development

From the repository root, create a Python 3.13 environment and install the pinned packages:

```powershell
py -3.13 -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements-dev.txt
python app.py
```

The local dashboard and API are available together at <http://127.0.0.1:5000/>. This runs the chatbot against the local Flask backend, with no external LLM. Run tests with:

```powershell
python -m pytest -q
```

## Troubleshooting

- **Health returns 503:** check the Render build logs and confirm that `Model/crop_model.joblib`, `Model/model_info.json`, and `Model/evaluation_metrics.json` are in the repository. The app logs model-load errors and does not substitute a fake prediction.
- **Browser reports a CORS error:** verify that `ALLOWED_ORIGINS` contains the exact deployed frontend origin, without a trailing slash, then redeploy the API.
- **Pages still shows the previous site:** check that the latest workflow run completed successfully and that Pages is configured to deploy with GitHub Actions.
- **The service is waking up:** free services can sleep when idle. Wait for the health check to respond, then retry the prediction.
- **The backend still returns the old API response:** verify the Render service's latest deployment commit and deploy status. If it is not deploying from the pushed commit, trigger a manual deploy from the Render service dashboard.
- **The installed app still shows an older shell:** reconnect, open the site, and use the update notice when it appears. If it remains stale, remove the old site data/service worker and reopen the deployed site.
- **Offline mode does not predict:** this is intentional. The worker never caches the model API; reconnect before submitting predictions or chat messages.
- **Prediction reports an input error:** check all seven exact field names and use finite numbers. Negative nutrient/rainfall readings, temperatures outside -30–60 °C, humidity outside 0–100%, and pH outside 0–14 are rejected.
