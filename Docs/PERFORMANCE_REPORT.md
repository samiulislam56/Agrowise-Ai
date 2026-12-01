# AgroWise AI performance report

## Summary

The saved Random Forest was not retrained or modified. The measured local prediction path now builds one ordered row and uses a single `predict_proba()` traversal to select the maximum-vote class and return its actual class vote share. The static frontend no longer requests live `/api/model-info` during startup. Crop photos are resized, re-encoded, and loaded only when their cards approach the viewport. Results below are measured observations, not a Lighthouse score or production latency guarantee.

## Backend measurements

| Measurement | Before | After | Notes |
|---|---:|---:|---|
| Local `recommend_crop()` median / p95 | 52.7 / 79.7 ms | 22.4 / 30.0 ms | Baseline: 100 local samples; after: 60 samples, warm-up excluded |
| Flask test-client prediction median / p95 | 42.7 / 102.9 ms | 26.2 / 32.7 ms | Baseline and after are separate local runs; after used 60 sequential requests |
| Local 4-thread concurrent test-client run | — | 1.29 s total / ~31 requests/s | 40 valid requests; per-request p95 180.8 ms |
| API requests needed for initial live readiness/model data | 2 | 1 | Static metadata replaces the redundant `/api/model-info` fetch; readiness still calls `/api/health` |

The post-change local process import plus initial model load took 9.1 s in this run; three subsequent `load_model()` calls had a 156 ms median. These values vary with the machine and Python environment. The 4-thread test is a small local check, not a load test or a Render capacity claim.

### Production baseline (before this change)

- First Render `/api/health`: approximately **43.3 s**, consistent with a sleeping free instance waking.
- Fifteen warm `/api/predict` requests: **102.5 ms median**, **495.4 ms p95**.
- After deployment, `/api/health` returned `Cache-Control: no-store` and `Server-Timing`; the sample prediction returned `rice` with a 0.93 model vote share. A separate set of 15 warm production predictions measured **146.8 ms client p50 / 446.4 ms p95** using `Invoke-WebRequest`, and **7.35 ms application p50 / 13.12 ms p95** from the `Server-Timing` header. The client value includes network/proxy time. These small samples were collected under different conditions, so the baseline and post-deploy numbers do not establish a production improvement or guarantee.

## Frontend assets and loading

| Asset group | Before | After |
|---|---:|---:|
| 22 crop images | 5,222,777 bytes | 2,807,567 bytes |
| Total `frontend/` files | 5,392,240 bytes | 3,039,348 bytes |

The image set is **46.2% smaller**; total frontend files are **43.7% smaller**, even after adding the manifest, offline page, worker, and icons. Local derivatives use a maximum dimension of 900 px and JPEG encoder quality setting 84. Attribution and license terms remain those of the original Commons files.

The original browser audit observed about 1.33 MB encoded for five hero/carousel photos because all photo scenes were preloaded. The carousel now waits for the selected image to load/decode, leaves the current slide in place if loading fails, and only preloads the next photo scene. Crop cards use a 400 px intersection margin instead of assigning every image URL immediately. A clean local 1280×900 load requested only `rice.jpg` from the crop set; its current file is 142,602 bytes. Other crop images load as their cards approach view.

## Reliability, privacy, and offline behavior

- API responses use `Cache-Control: no-store` and include `Server-Timing`. Logs record method, endpoint, status, and duration without request bodies.
- JSON request bodies are capped at 16 KB and oversized requests receive a JSON 413 response.
- Prediction and chat POSTs use a configurable in-memory limit of 120 requests/minute per remote address and endpoint per worker by default (`API_RATE_LIMIT_PER_MINUTE`). This is best-effort only and is not a distributed rate limit or WAF.
- The app shell, public static metadata, and application assets may be cached; requested crop photos are cached as they are used. The worker explicitly skips every `/api/` URL and non-GET request. Chat and model predictions are not cached or fabricated offline.
- The default theme follows the device's color scheme. The only browser local-storage item is the chosen theme; chat messages and prediction history are not saved.
- Manifest and service-worker URLs are relative, with `scope: "./"`, so GitHub Pages' `/Agrowise-Ai/` subpath is supported.

## Validation and limitations

- **85 backend tests passed**, including prediction-label parity for 42 representative valid inputs, vote-share parity for 24 generated inputs, 413 handling, rate limiting, and response headers.
- `node --check` passed for `frontend/assets/app.js` and `frontend/service-worker.js`; the manifest parses as JSON; `git diff --check` passed.
- Pylance reported no diagnostics for `app.py` or `tests/test_app.py`.
- Local browser checks covered 360–1920 px widths, system light/dark switching, manual theme override, sample prediction, carousel load failure, offline fallback, and API-cache exclusion.
- No physical-device install test, Lighthouse run, Render resource telemetry, or post-change backend latency result is claimed here.
