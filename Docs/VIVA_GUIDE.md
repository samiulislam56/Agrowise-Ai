# AgroWise AI viva guide

## Project in one minute

AgroWise AI is an educational crop-classification project. It accepts seven soil and climate measurements and uses an already-trained Random Forest classifier to select one of 22 crop labels. The application does not retrain or modify the model.

The serialized artifact was checked against the notebook and runtime: `n_estimators=100`, `random_state=42`, seven features in API order, and 22 classes. Its recorded SHA-256 is `DEA90E1BA9643C861282DF7427BF87287E26DBD3489C8F91E9D3FC212901BCF4`.

## Dataset and experiment

- The notebook uses 2,200 labelled rows from the Crop Recommendation dataset.
- Each row has nitrogen (`N`), phosphorus (`P`), potassium (`K`), temperature, humidity, soil pH, rainfall, and a crop label.
- The notebook uses a stratified 80/20 train/test split with `random_state=42`: 1,760 training rows and 440 test rows.
- Five-fold cross-validation is reported on the training data.
- The shipped artifact is a Random Forest; the notebook also compares it with a Decision Tree.

## Reported results

| Model | Test accuracy | Macro precision | Macro recall | Macro F1 | 5-fold CV macro F1 | Correct / test rows |
|---|---:|---:|---:|---:|---:|---:|
| Decision Tree | 97.9545% | 98.0598% | 97.9545% | 97.9423% | 98.5114% | 431 / 440 |
| Random Forest | 99.5455% | 99.5671% | 99.5455% | 99.5452% | 99.3158% | 438 / 440 |

The notebook records two Random Forest test errors: one blackgram sample predicted as maize and one rice sample predicted as jute. These metrics describe this particular split and dataset, not expected field accuracy.

## Feature importance

The exported Random Forest reports the following importance values:

| Feature | Importance |
|---|---:|
| Rainfall | 23.0184% |
| Humidity | 22.4227% |
| Potassium | 17.5393% |
| Phosphorus | 15.0850% |
| Nitrogen | 9.6363% |
| Temperature | 7.2375% |
| Soil pH | 5.0608% |

Feature importance describes how the fitted model uses features. It does not show that changing one feature causes a crop to grow better.

## API and validation

- `GET /api/health` reports whether the trained artifact loaded.
- `GET /api/model-info` exposes model classes, training ranges, evaluation metrics, and feature importance.
- `POST /api/predict` accepts all seven feature names and returns the model prediction and the forest's vote share for that predicted class.
- `POST /api/chat` serves a bilingual, rule-based assistant. It only answers allowlisted model/system questions or guides a prediction through the same input validation and `recommend_crop()` function as the form.
- The server uses one `predict_proba()` pass to select the highest-vote class and provide its vote share. Direct `model.predict()` parity is tested against 42 representative valid inputs; the saved model artifact is not changed.
- Inputs must be numeric and finite. Nutrients and rainfall cannot be negative; temperature must be -30–60 °C; humidity must be 0–100%; pH must be 0–14.
- Inputs outside the dataset's observed feature ranges are still evaluated but carry a warning.
- The returned vote share is not a calibrated probability or yield estimate.
- API responses are `no-store`, include server timing, and return a structured 413 when the 16 KB request limit is exceeded. A configurable in-process request limit is best-effort, not a distributed edge control.
- Chat prediction collection uses the fixed order `N`, `P`, `K`, `temperature`, `humidity`, `ph`, `rainfall`. The API returns missing fields rather than guessing values. Chat messages and partial input state are not persisted or logged.

## Dashboard and deployment

- The responsive dashboard includes collapsible desktop and mobile navigation for Overview, Recommendation, Soil Analysis, Crop Explorer, Model Performance, How It Works, About Project, and the assistant.
- The five-scene hero carousel combines four locally sourced crop photos with an original inline seed-to-sprout illustration. It supports indicators, progress, pause/resume, keyboard controls, touch swipe, and reduced-motion preferences.
- The overview follows the supplied greenhouse-dashboard layout, with an isometric crop plot, model-status panel, input-completion chart, and responsive metric tiles that mirror the seven values entered in the prediction form. They are form previews, not live field sensors; the scene's pointer tilt is disabled for reduced-motion preferences.
- The default System theme follows OS light/dark preference; Light and Dark can also be selected. A relative-scope PWA worker supports app-shell/offline viewing and never caches API requests, so prediction and chat remain online-only.
- Crop images are resized to a 900 px maximum dimension, re-encoded as JPEG derivatives, and loaded near the viewport. The total crop-image bytes fell from 5,222,777 to 2,807,567; see [`PERFORMANCE_REPORT.md`](PERFORMANCE_REPORT.md) for measurements and limits.
- Soil analysis is empty until a successful model response arrives. It then displays the submitted seven values against observed training ranges; the visualization does not label values as agronomically deficient or suitable.
- A returned crop result uses that crop's bundled photo and bilingual description. Example profiles only populate the form; they do not produce a result until the model API is called.
- GitHub Pages and Vercel serve the frontend; Render hosts the Flask model API. The production `/api/health` endpoint reported `model_ready: true`, and `/api/predict` returned the expected `rice` result for the sample below. The frontend points to the Render API and shows its live health status.
- The assistant is deterministic and is not a general-purpose or generative AI. It sends questions to the project API for fixed, verified answers; the API does not save chat history or request an external LLM.

## Sample used by the app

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

The saved model predicts `rice` for this example. The other included reference examples predict `apple` and `coffee`; focused parity tests compare API output with the artifact directly.

## Common viva questions

### Why use a Random Forest?

It combines predictions from multiple decision trees and, in the notebook's reported experiment, it outperformed the single Decision Tree on the held-out test set. This comparison does not imply it is best for every dataset or region.

### Why report macro metrics?

Macro precision, recall, and F1 calculate a score per class and average them equally. This helps show class-wise performance rather than letting larger classes dominate the average.

### Does 99.55% accuracy mean the model is 99.55% reliable on farms?

No. It is the reported accuracy on 440 held-out examples from this dataset. Farm conditions, measurement quality, crop varieties, geography, season, economics, and other factors may differ.

### What should a farmer do with a recommendation?

Treat it as an educational starting point, then verify soil-test results and crop suitability with local agricultural experts.
