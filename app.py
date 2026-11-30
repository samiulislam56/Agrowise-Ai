import json
import logging
import math
import os
from pathlib import Path
from typing import Any

import joblib
import pandas as pd
from flask import Flask, abort, jsonify, request, send_from_directory
from flask_cors import CORS

BASE_DIR = Path(__file__).resolve().parent
MODEL_DIR = BASE_DIR / "Model"
FRONTEND_DIR = BASE_DIR / "frontend"
MODEL_PATH = MODEL_DIR / "crop_model.joblib"
METADATA_PATH = MODEL_DIR / "model_info.json"
METRICS_PATH = MODEL_DIR / "evaluation_metrics.json"
FEATURES = ["N", "P", "K", "temperature", "humidity", "ph", "rainfall"]
HARD_LIMITS = {
    "N": (0, None),
    "P": (0, None),
    "K": (0, None),
    "temperature": (-30, 60),
    "humidity": (0, 100),
    "ph": (0, 14),
    "rainfall": (0, None),
}

logging.basicConfig(level=os.getenv("LOG_LEVEL", "INFO"))
logger = logging.getLogger(__name__)


def load_model() -> tuple[Any, dict[str, Any], dict[str, Any]]:
    """Load and verify the exported classifier and its published metadata."""
    with METADATA_PATH.open(encoding="utf-8") as file:
        metadata = json.load(file)
    with METRICS_PATH.open(encoding="utf-8") as file:
        metrics = json.load(file)

    loaded_model = joblib.load(MODEL_PATH)
    if not callable(getattr(loaded_model, "predict", None)):
        raise TypeError("The exported model does not provide predict().")

    model_features = getattr(loaded_model, "feature_names_in_", None)
    if model_features is None or list(model_features) != FEATURES:
        raise ValueError("The model feature names or order do not match the API.")
    if metadata.get("features") != FEATURES:
        raise ValueError("Model metadata feature names or order do not match the API.")

    model_classes = [str(label) for label in loaded_model.classes_]
    if model_classes != metadata.get("crop_categories"):
        raise ValueError("Model classes do not match the published crop categories.")

    return loaded_model, metadata, metrics


model: Any | None = None
model_metadata: dict[str, Any] = {}
evaluation_metrics: dict[str, Any] = {}
model_load_error: str | None = None

try:
    model, model_metadata, evaluation_metrics = load_model()
    logger.info("Loaded %s model with %d crop classes.", model_metadata["model_name"], len(model.classes_))
except Exception:
    model_load_error = "The trained model is unavailable. Check the server logs."
    logger.exception("Could not load the trained crop model.")

app = Flask(__name__, static_folder=None)
allowed_origins = [
    origin.strip()
    for origin in os.getenv(
        "ALLOWED_ORIGINS", "https://samiulislam56.github.io"
    ).split(",")
    if origin.strip()
]
CORS(
    app,
    resources={
        r"/api/*": {
            "origins": allowed_origins,
            "methods": ["GET", "POST", "OPTIONS"],
            "allow_headers": ["Content-Type"],
        }
    },
)


def validate_input(payload: Any) -> tuple[dict[str, float] | None, dict[str, str]]:
    """Validate a JSON object without coercing or changing submitted values."""
    if not isinstance(payload, dict):
        return None, {"_request": "Request body must be a JSON object."}

    errors: dict[str, str] = {}
    missing = [feature for feature in FEATURES if feature not in payload]
    unexpected = [key for key in payload if key not in FEATURES]
    if missing:
        errors["_request"] = f"Missing required fields: {', '.join(missing)}."
    if unexpected:
        errors["_request"] = (
            f"Unexpected fields: {', '.join(map(str, unexpected))}."
        )

    values: dict[str, float] = {}
    for feature in FEATURES:
        if feature not in payload:
            continue
        value = payload[feature]
        if isinstance(value, bool) or not isinstance(value, (int, float)):
            errors[feature] = "Enter a numeric value."
            continue
        try:
            numeric_value = float(value)
        except (OverflowError, ValueError):
            errors[feature] = "Value must be finite."
            continue
        if not math.isfinite(numeric_value):
            errors[feature] = "Value must be finite."
            continue
        values[feature] = numeric_value

    if errors:
        return None, errors

    for feature, (minimum, maximum) in HARD_LIMITS.items():
        value = values[feature]
        if minimum is not None and value < minimum:
            errors[feature] = f"Must be at least {minimum}."
        elif maximum is not None and value > maximum:
            errors[feature] = f"Must be no more than {maximum}."

    if errors:
        return None, errors
    return values, {}


def recommend_crop(values: dict[str, float]) -> tuple[str, float | None]:
    """Run the actual exported Random Forest model on one ordered row."""
    if model is None:
        raise RuntimeError(model_load_error or "Model is unavailable.")

    input_data = pd.DataFrame([[values[name] for name in FEATURES],], columns=FEATURES)
    predicted_crop = str(model.predict(input_data)[0])
    probability: float | None = None

    predict_proba = getattr(model, "predict_proba", None)
    if callable(predict_proba):
        class_labels = [str(label) for label in model.classes_]
        probability = float(
            predict_proba(input_data)[0][class_labels.index(predicted_crop)]
        )
    return predicted_crop, probability


def build_model_info() -> dict[str, Any]:
    if model is None:
        raise RuntimeError(model_load_error or "Model is unavailable.")

    importances = [
        {"feature": feature, "importance": float(importance)}
        for feature, importance in zip(FEATURES, model.feature_importances_)
    ]
    importances.sort(key=lambda item: item["importance"], reverse=True)

    return {
        "model_name": model_metadata["model_name"],
        "features": FEATURES,
        "crop_categories": [str(label) for label in model.classes_],
        "dataset": evaluation_metrics["dataset"],
        "evaluation": evaluation_metrics["evaluation"],
        "feature_ranges": {
            feature: {
                "min": float(model_metadata["feature_min"][feature]),
                "max": float(model_metadata["feature_max"][feature]),
            }
            for feature in FEATURES
        },
        "feature_importance": importances,
        "versions": {
            "scikit_learn": model_metadata["sklearn_version"],
            "python": model_metadata["python_version"],
        },
        "limitations": evaluation_metrics["limitations"],
    }


@app.get("/")
def index():
    return send_from_directory(FRONTEND_DIR, "index.html")


@app.get("/api/health")
def health():
    if model is None:
        return (
            jsonify(
                {
                    "status": "unavailable",
                    "model_ready": False,
                    "error": model_load_error or "Model is unavailable.",
                }
            ),
            503,
        )
    return jsonify(
        {
            "status": "ok",
            "model_ready": True,
            "model_name": model_metadata["model_name"],
        }
    )


@app.get("/api/model-info")
def model_info():
    if model is None:
        return (
            jsonify(
                {
                    "success": False,
                    "error": "model_unavailable",
                    "message": model_load_error or "Model is unavailable.",
                }
            ),
            503,
        )
    return jsonify(build_model_info())


@app.post("/api/predict")
def predict():
    if not request.is_json:
        return (
            jsonify(
                {
                    "success": False,
                    "error": "unsupported_media_type",
                    "message": "Send the input as application/json.",
                }
            ),
            415,
        )

    values, errors = validate_input(request.get_json(silent=True))
    if errors:
        return (
            jsonify(
                {
                    "success": False,
                    "error": "invalid_input",
                    "message": "Check the highlighted input values.",
                    "fields": errors,
                }
            ),
            400,
        )
    if model is None:
        return (
            jsonify(
                {
                    "success": False,
                    "error": "model_unavailable",
                    "message": model_load_error or "Model is unavailable.",
                }
            ),
            503,
        )

    assert values is not None
    try:
        predicted_crop, probability = recommend_crop(values)
    except Exception as exc:
        logger.exception("Crop prediction failed.")
        return (
            jsonify(
                {
                    "success": False,
                    "error": "prediction_failed",
                    "message": f"Prediction failed: {type(exc).__name__}.",
                }
            ),
            500,
        )

    warnings = []
    for feature in FEATURES:
        minimum = float(model_metadata["feature_min"][feature])
        maximum = float(model_metadata["feature_max"][feature])
        value = values[feature]
        if value < minimum or value > maximum:
            warnings.append(
                {
                    "feature": feature,
                    "value": value,
                    "minimum": minimum,
                    "maximum": maximum,
                }
            )

    return jsonify(
        {
            "success": True,
            "predicted_crop": predicted_crop,
            "model": model_metadata["model_name"],
            "probability": probability,
            "inputs": values,
            "warnings": warnings,
        }
    )


@app.get("/data/model_info.json")
def public_model_metadata():
    return send_from_directory(MODEL_DIR, "model_info.json")


@app.get("/data/evaluation_metrics.json")
def public_evaluation_metrics():
    return send_from_directory(MODEL_DIR, "evaluation_metrics.json")


@app.get("/<path:asset_path>")
def frontend_asset(asset_path: str):
    try:
        return send_from_directory(FRONTEND_DIR, asset_path)
    except FileNotFoundError:
        abort(404)


if __name__ == "__main__":
    app.run(host="127.0.0.1", port=int(os.getenv("PORT", "5000")), debug=False)
