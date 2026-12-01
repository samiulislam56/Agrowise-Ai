import json
import logging
import math
import os
import re
from collections import deque
from pathlib import Path
from threading import Lock
from time import monotonic
from typing import Any

import joblib
import pandas as pd
from flask import Flask, abort, g, jsonify, request, send_from_directory
from flask_cors import CORS
from werkzeug.exceptions import RequestEntityTooLarge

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
CHAT_FEATURE_ALIASES = {
    "N": ("nitrogen", "N", "নাইট্রোজেনের মান", "নাইট্রোজেন"),
    "P": ("phosphorus", "P", "ফসফরাসের মান", "ফসফরাস"),
    "K": ("potassium", "K", "পটাশিয়ামের মান", "পটাশিয়াম", "পটাশ"),
    "temperature": ("temperature", "temp", "তাপমাত্রার মান", "তাপমাত্রা"),
    "humidity": ("humidity", "আর্দ্রতার মান", "আর্দ্রতা"),
    "ph": ("soil ph", "pH", "মাটির pH", "মাটির পিএইচ", "পিএইচ"),
    "rainfall": ("rainfall", "rain", "বৃষ্টিপাতের মান", "বৃষ্টিপাত"),
}
CHAT_FEATURE_NAMES = {
    "en": {
        "N": "nitrogen",
        "P": "phosphorus",
        "K": "potassium",
        "temperature": "temperature",
        "humidity": "humidity",
        "ph": "soil pH",
        "rainfall": "rainfall",
    },
    "bn": {
        "N": "নাইট্রোজেন",
        "P": "ফসফরাস",
        "K": "পটাশিয়াম",
        "temperature": "তাপমাত্রা",
        "humidity": "আর্দ্রতা",
        "ph": "মাটির pH",
        "rainfall": "বৃষ্টিপাত",
    },
}
CHAT_NUMBER_PATTERN = r"[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?"
CHAT_INJECTION_PATTERNS = [
    re.compile(
        r"\b(ignore|disregard|forget|override|bypass)\b.{0,60}\b(instructions?|prompts?|rules?|system)\b",
        re.IGNORECASE,
    ),
    re.compile(
        r"\b(reveal|show|print|dump|expose)\b.{0,40}\b(secrets?|credentials?|tokens?|passwords?|api keys?|environment|system prompts?|source code|files?)\b",
        re.IGNORECASE,
    ),
    re.compile(r"\b(execute|run|shell|command)\b", re.IGNORECASE),
    re.compile(
        r"(নির্দেশনা|নিয়ম|প্রম্পট).{0,30}(উপেক্ষা|ভুলে|মানবে না)|"
        r"(গোপন তথ্য|পাসওয়ার্ড|এপিআই কী|সিস্টেম প্রম্পট|ফাইল দেখাও|কোড চালাও)",
        re.IGNORECASE,
    ),
]
CHAT_UNRELATED_PATTERNS = [
    re.compile(
        r"\b(weather forecast|tomorrow'?s weather|weather.{0,20}\btomorrow\b|tomorrow.{0,20}\bweather\b|news|politics|football|recipe|joke|poem|medical advice|stock price|bitcoin)\b",
        re.IGNORECASE,
    ),
    re.compile(
        r"(আগামীকালের আবহাওয়া|আবহাওয়ার পূর্বাভাস|খবর|রাজনীতি|ফুটবল|রেসিপি|কবিতা|চিকিৎসা পরামর্শ|শেয়ার বাজার)",
        re.IGNORECASE,
    ),
]
CHAT_INTENT_PATTERNS = [
    (
        "cancel",
        re.compile(
            r"\b(cancel|stop|reset|start over)\b|"
            r"(বাতিল|বন্ধ কর|আবার শুরু|নতুন করে শুরু)",
            re.IGNORECASE,
        ),
    ),
    (
        "configuration",
        re.compile(
            r"\b(n_estimators|number of trees|tree count|how many trees|random_state|random state|model parameters?)\b|"
            r"(কতটি গাছ|গাছের সংখ্যা|র‍্যান্ডম স্টেট|মডেলের প্যারামিটার)",
            re.IGNORECASE,
        ),
    ),
    (
        "feature_importance",
        re.compile(
            r"\b(feature importance|important features?|which feature matters?)\b|"
            r"(ফিচারের গুরুত্ব|কোন ফিচার বেশি গুরুত্বপূর্ণ)",
            re.IGNORECASE,
        ),
    ),
    (
        "accuracy",
        re.compile(
            r"\b(accuracy|accurate|precision|recall|macro f1|f1 score|test score|test results?|performance|cross.validation)\b|"
            r"(নির্ভুলতা|একুরেসি|পরীক্ষার ফল|স্কোর|পারফরম্যান্স|ক্রস ভ্যালিডেশন)",
            re.IGNORECASE,
        ),
    ),
    (
        "limitations",
        re.compile(
            r"\b(limitation|limits|confidence|probability|guarantee|real.world|field performance|yield)\b|"
            r"(সীমাবদ্ধতা|নিশ্চয়তা|নিশ্চিত|বাস্তব ফল|ফলন)",
            re.IGNORECASE,
        ),
    ),
    (
        "classes",
        re.compile(
            r"\b(crop classes|which crops|crops included|crop categories|crop names)\b|"
            r"(ফসলের শ্রেণি|কোন ফসল|ফসলগুলো|কতটি ফসল|ফসলের নাম)",
            re.IGNORECASE,
        ),
    ),
    (
        "dataset",
        re.compile(
            r"\b(dataset|training data|training records|test records|samples|cross.validation data)\b|"
            r"(ডেটাসেট|প্রশিক্ষণ ডেটা|প্রশিক্ষণ রেকর্ড|টেস্ট রেকর্ড|নমুনা)",
            re.IGNORECASE,
        ),
    ),
    (
        "validation",
        re.compile(
            r"\b(validation|valid values|input limits|accepted range|allowed range|measurement range)\b|"
            r"(ভ্যালিডেশন|গ্রহণযোগ্য সীমা|ইনপুট সীমা|কত থেকে কত)",
            re.IGNORECASE,
        ),
    ),
    (
        "deployment",
        re.compile(
            r"\b(deploy|deployment|website url|github pages|vercel|render service|where is the app)\b|"
            r"(ডেপ্লয়|ডিপ্লয়|ওয়েবসাইটের লিংক|কোথায় ব্যবহার)",
            re.IGNORECASE,
        ),
    ),
    (
        "health",
        re.compile(
            r"\b(api health|api status|model online|server status|is the api online)\b|"
            r"(এপিআই স্ট্যাটাস|মডেল অনলাইন|সার্ভার চালু)",
            re.IGNORECASE,
        ),
    ),
    (
        "assistant",
        re.compile(
            r"\b(what can you do|assistant scope|chatbot|chat assistant|are you an llm)\b|"
            r"(তুমি কী করতে পার|চ্যাটবট|চ্যাট সহায়ক|তুমি কি এআই)",
            re.IGNORECASE,
        ),
    ),
    (
        "prediction",
        re.compile(
            r"\b(predict|prediction|recommendation|recommend|crop suggestion|suggest a crop|how does it work)\b|"
            r"(পূর্বাভাস|ফসলের পরামর্শ|ফসল সুপারিশ|পরামর্শ চাই|কীভাবে কাজ|কিভাবে কাজ)",
            re.IGNORECASE,
        ),
    ),
    (
        "features",
        re.compile(
            r"\b(features?|inputs?|measurements?|soil values|npk)\b|"
            r"\b(what|which|list|explain|tell me about)\b.{0,30}\b(nitrogen|phosphorus|potassium|temperature|humidity|rainfall|soil ph)\b|"
            r"(ফিচার|ইনপুট|কী কী তথ্য|কোন তথ্য|কোন ইনপুট|কী|কি).{0,24}(নাইট্রোজেন|ফসফরাস|পটাশিয়াম|তাপমাত্রা|আর্দ্রতা|বৃষ্টিপাত|পিএইচ)",
            re.IGNORECASE,
        ),
    ),
    (
        "model",
        re.compile(
            r"\b(random forest|classifier|classification algorithm)\b|"
            r"\b(what|which|name|type|explain|details about|tell me about|how does)\b.{0,35}\b(model|algorithm)\b|"
            r"\b(model|algorithm)\b.{0,35}\b(used|name|type|work|trained|saved|info|details)\b|"
            r"(র‍্যান্ডম ফরেস্ট|ক্লাসিফায়ার)|"
            r"(কোন|কী|কি|নাম|ব্যবহার|প্রশিক্ষিত|কাজ|তথ্য).{0,25}(মডেল|অ্যালগরিদম)|"
            r"(মডেল|অ্যালগরিদম).{0,25}(কোন|কী|কি|নাম|ব্যবহার|প্রশিক্ষিত|কাজ|তথ্য)",
            re.IGNORECASE,
        ),
    ),
]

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
app.config["MAX_CONTENT_LENGTH"] = 16_384
app.config["API_RATE_LIMIT_PER_MINUTE"] = int(
    os.getenv("API_RATE_LIMIT_PER_MINUTE", "120")
)
_rate_limit_lock = Lock()
_rate_limit_requests: dict[tuple[str, str], deque[float]] = {}
_rate_limit_request_count = 0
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


@app.before_request
def start_request_timer():
    g.request_started_at = monotonic()
    if request.method != "POST" or request.path not in {"/api/predict", "/api/chat"}:
        return None

    limit = app.config["API_RATE_LIMIT_PER_MINUTE"]
    if limit <= 0:
        return None

    global _rate_limit_request_count
    now = monotonic()
    key = (request.remote_addr or "unknown", request.path)
    with _rate_limit_lock:
        bucket = _rate_limit_requests.setdefault(key, deque())
        while bucket and now - bucket[0] >= 60:
            bucket.popleft()
        if len(bucket) >= limit:
            retry_after = max(1, math.ceil(60 - (now - bucket[0])))
            limited = True
        else:
            bucket.append(now)
            retry_after = 0
            limited = False

        _rate_limit_request_count += 1
        if _rate_limit_request_count % 256 == 0:
            stale_keys = [
                request_key
                for request_key, requests in _rate_limit_requests.items()
                if not requests or now - requests[-1] >= 60
            ]
            for request_key in stale_keys:
                _rate_limit_requests.pop(request_key, None)

    if limited:
        response = jsonify(
            {
                "success": False,
                "error": "rate_limited",
                "message": "Too many requests. Please wait before trying again.",
            }
        )
        response.status_code = 429
        response.headers["Retry-After"] = str(retry_after)
        return response
    return None


@app.after_request
def add_api_response_headers(response):
    if request.path.startswith("/api/"):
        response.headers["Cache-Control"] = "no-store"
        started_at = getattr(g, "request_started_at", None)
        if started_at is not None:
            duration_ms = (monotonic() - started_at) * 1000
            response.headers["Server-Timing"] = f"app;dur={duration_ms:.2f}"
            logger.info(
                "api_request method=%s endpoint=%s status=%s duration_ms=%.2f",
                request.method,
                request.endpoint or "unknown",
                response.status_code,
                duration_ms,
            )
    return response


@app.errorhandler(RequestEntityTooLarge)
def handle_request_too_large(error):
    logger.warning("Rejected oversized request (%s).", type(error).__name__)
    return (
        jsonify(
            {
                "success": False,
                "error": "request_too_large",
                "message": "Request body exceeds the 16 KB limit.",
            }
        ),
        413,
    )


def validate_feature_value(
    feature: str, value: Any, *, enforce_limits: bool = True
) -> tuple[float | None, str | None]:
    """Validate a single feature using the same numeric and physical bounds."""
    if isinstance(value, bool) or not isinstance(value, (int, float)):
        return None, "Enter a numeric value."
    try:
        numeric_value = float(value)
    except (OverflowError, ValueError):
        return None, "Value must be finite."
    if not math.isfinite(numeric_value):
        return None, "Value must be finite."

    if enforce_limits:
        minimum, maximum = HARD_LIMITS[feature]
        if minimum is not None and numeric_value < minimum:
            return None, f"Must be at least {minimum}."
        if maximum is not None and numeric_value > maximum:
            return None, f"Must be no more than {maximum}."
    return numeric_value, None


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
        numeric_value, error = validate_feature_value(
            feature, payload[feature], enforce_limits=False
        )
        if error:
            errors[feature] = error
        else:
            assert numeric_value is not None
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

    input_data = pd.DataFrame([[values[name] for name in FEATURES]], columns=FEATURES)
    probability: float | None = None

    predict_proba = getattr(model, "predict_proba", None)
    if callable(predict_proba):
        class_probabilities = predict_proba(input_data)[0]
        predicted_index = max(
            range(len(class_probabilities)),
            key=class_probabilities.__getitem__,
        )
        predicted_crop = str(model.classes_[predicted_index])
        probability = float(class_probabilities[predicted_index])
    else:
        predicted_crop = str(model.predict(input_data)[0])
    return predicted_crop, probability


def build_prediction_result(values: dict[str, float]) -> dict[str, Any]:
    """Build the common prediction response used by both API workflows."""
    predicted_crop, probability = recommend_crop(values)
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
    return {
        "success": True,
        "predicted_crop": predicted_crop,
        "model": model_metadata["model_name"],
        "probability": probability,
        "inputs": values,
        "warnings": warnings,
    }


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
        result = build_prediction_result(values)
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

    return jsonify(result)


def validate_chat_context(payload: Any) -> tuple[dict[str, float] | None, dict[str, str]]:
    if not isinstance(payload, dict):
        return None, {"_request": "prediction_inputs must be an object."}

    unexpected = [key for key in payload if key not in FEATURES]
    if unexpected:
        return None, {
            "_request": f"Unexpected prediction fields: {', '.join(map(str, unexpected))}."
        }

    values: dict[str, float] = {}
    errors: dict[str, str] = {}
    for feature, value in payload.items():
        numeric_value, error = validate_feature_value(feature, value)
        if error:
            errors[feature] = error
        else:
            assert numeric_value is not None
            values[feature] = numeric_value
    return (None, errors) if errors else (values, {})


def normalize_chat_digits(text: str) -> str:
    return text.translate(str.maketrans("০১২৩৪৫৬৭৮৯", "0123456789"))


def extract_chat_values(
    message: str,
    existing_values: dict[str, float],
    *,
    allow_unlabeled: bool,
) -> dict[str, float]:
    text = normalize_chat_digits(message)
    parsed: dict[str, float] = {}

    for feature, aliases in CHAT_FEATURE_ALIASES.items():
        for alias in sorted(aliases, key=len, reverse=True):
            escaped_alias = re.escape(alias)
            if alias.isascii():
                escaped_alias = rf"(?<![A-Za-z0-9]){escaped_alias}(?![A-Za-z0-9])"
            pattern = re.compile(
                rf"{escaped_alias}\s*(?:(?:value|amount|মান)\s*)?"
                rf"(?:is\b|=|:|হলো|হয়)?\s*({CHAT_NUMBER_PATTERN})",
                re.IGNORECASE,
            )
            matches = list(pattern.finditer(text))
            if matches:
                try:
                    parsed[feature] = float(matches[-1].group(1))
                except ValueError:
                    parsed.pop(feature, None)
                break

    if parsed or not allow_unlabeled:
        return parsed

    numbers = re.findall(CHAT_NUMBER_PATTERN, text)
    if len(numbers) == len(FEATURES):
        return {
            feature: float(value)
            for feature, value in zip(FEATURES, numbers)
        }
    if len(numbers) == 1:
        missing = [feature for feature in FEATURES if feature not in existing_values]
        if missing:
            return {missing[0]: float(numbers[0])}
    return {}


def classify_chat_intent(message: str) -> str | None:
    for pattern in CHAT_INJECTION_PATTERNS:
        if pattern.search(message):
            return "out_of_scope"
    for pattern in CHAT_UNRELATED_PATTERNS:
        if pattern.search(message):
            return "out_of_scope"
    for intent, pattern in CHAT_INTENT_PATTERNS:
        if pattern.search(message):
            return intent
    if re.search(r"\b(assalamu alaikum|salam)\b|আসসালামু আলাইকুম|সালাম", message, re.IGNORECASE):
        return "greeting"
    return None


def chat_fact_answer(intent: str, language: str) -> str:
    is_bangla = language == "bn"
    if intent == "greeting":
        return (
            "ওয়ালাইকুম আসসালাম! মডেল বা AgroWise সিস্টেম নিয়ে কী জানতে চান?"
            if is_bangla
            else "Wa alaikum assalam! What would you like to know about the model or AgroWise system?"
        )
    if intent == "model":
        model_name = model_metadata.get("model_name")
        if not model_name:
            return "মডেলের তথ্য লোড হয়নি।" if is_bangla else "Verified model information is unavailable."
        return (
            f"এই সিস্টেমটি সংরক্ষিত প্রশিক্ষিত {model_name} classifier ব্যবহার করে; ওয়েবসাইট মডেলটি retrain করে না।"
            if is_bangla
            else f"This system uses the saved, trained {model_name} classifier; the website does not retrain it."
        )
    if intent == "configuration":
        if model is None:
            return "মডেলের কনফিগারেশন এখন পাওয়া যাচ্ছে না।" if is_bangla else "The model configuration is currently unavailable."
        trees = getattr(model, "n_estimators", None)
        random_state = getattr(model, "random_state", None)
        if trees is None or random_state is None:
            return "এই তথ্য সংরক্ষিত মডেলে নেই।" if is_bangla else "Those settings are not present in the saved model."
        return (
            f"সংরক্ষিত Random Forest-এ {trees}টি গাছ এবং random_state={random_state}।"
            if is_bangla
            else f"The saved Random Forest has {trees} trees and random_state={random_state}."
        )
    if intent == "features":
        names = CHAT_FEATURE_NAMES["bn" if is_bangla else "en"]
        details = [
            f"{feature} ({names[feature]})"
            for feature in FEATURES
        ]
        return (
            "মডেলের সাতটি ইনপুট: " + ", ".join(details) + "। একক: N/P/K kg/ha, temperature °C, humidity %, pH এবং rainfall mm।"
            if is_bangla
            else "The model uses seven inputs: " + ", ".join(details) + ". Units: N/P/K kg/ha, temperature °C, humidity %, pH, and rainfall mm."
        )
    if intent == "classes":
        classes = model_metadata.get("crop_categories")
        if not isinstance(classes, list):
            return "ফসলের শ্রেণির তথ্য পাওয়া যাচ্ছে না।" if is_bangla else "Verified crop class information is unavailable."
        return (
            f"প্রশিক্ষিত মডেলে {len(classes)}টি শ্রেণি আছে: {', '.join(classes)}।"
            if is_bangla
            else f"The trained model has {len(classes)} classes: {', '.join(classes)}."
        )
    if intent == "dataset":
        dataset = evaluation_metrics.get("dataset", {})
        records = (
            dataset.get("total_records"),
            dataset.get("training_records"),
            dataset.get("testing_records"),
        )
        if not all(isinstance(value, int) for value in records):
            return "যাচাইকৃত ডেটাসেটের তথ্য পাওয়া যাচ্ছে না।" if is_bangla else "Verified dataset information is unavailable."
        total, training, testing = records
        return (
            f"নথিভুক্ত ডেটাসেটে {total}টি রেকর্ড; stratified 80/20 split-এ {training}টি training এবং {testing}টি test রেকর্ড।"
            if is_bangla
            else f"The documented dataset has {total} records; the stratified 80/20 split used {training} training and {testing} test records."
        )
    if intent == "accuracy":
        models = evaluation_metrics.get("evaluation", {}).get("models", [])
        forest = next((item for item in models if item.get("name") == "Random Forest"), None)
        dataset = evaluation_metrics.get("dataset", {})
        if not forest or not isinstance(dataset.get("testing_records"), int):
            return "যাচাইকৃত পরীক্ষার ফল পাওয়া যাচ্ছে না।" if is_bangla else "Verified evaluation results are unavailable."
        accuracy = float(forest["accuracy"]) * 100
        f1_score = float(forest["f1_score"]) * 100
        correct = forest.get("correct_predictions")
        testing = dataset["testing_records"]
        cv_f1 = float(forest["cross_validation_macro_f1"]) * 100
        return (
            f"নোটবুকের held-out test accuracy {accuracy:.2f}% ({correct}/{testing}); macro F1 {f1_score:.4f}% এবং 5-fold macro F1 {cv_f1:.4f}%। এগুলো dataset-এর ফল, মাঠের নিশ্চয়তা নয়।"
            if is_bangla
            else f"The notebook reports {accuracy:.2f}% held-out test accuracy ({correct}/{testing}), {f1_score:.4f}% macro F1, and {cv_f1:.4f}% 5-fold macro F1. These are dataset results, not a field guarantee."
        )
    if intent == "feature_importance":
        if model is None or not hasattr(model, "feature_importances_"):
            return "ফিচার গুরুত্বের তথ্য পাওয়া যাচ্ছে না।" if is_bangla else "Feature importance is unavailable."
        ranked = sorted(
            zip(FEATURES, model.feature_importances_),
            key=lambda item: float(item[1]),
            reverse=True,
        )
        summary = ", ".join(
            f"{name} {float(value) * 100:.2f}%"
            for name, value in ranked
        )
        return (
            f"সংরক্ষিত মডেলের feature importance: {summary}। এটি কারণ-সম্পর্ক বা কৃষিবৈজ্ঞানিক প্রভাব প্রমাণ করে না।"
            if is_bangla
            else f"Saved-model feature importance: {summary}. Importance is not causal evidence or agronomic advice."
        )
    if intent == "limitations":
        return (
            "এটি নির্দিষ্ট শিক্ষামূলক dataset-এ প্রশিক্ষিত শ্রেণিবিন্যাস মডেল। অঞ্চল, জাত, মাটির পূর্ণ পরীক্ষা, বাজার বা মৌসুমের সব প্রভাব এটি জানে না; ফলন বা বাস্তব উপযোগিতার নিশ্চয়তা দেয় না।"
            if is_bangla
            else "This is a classifier trained on a specific educational dataset. It does not account for every region, cultivar, full soil test, market, or season, and cannot guarantee yield or real-world suitability."
        )
    if intent == "validation":
        return (
            "N/P/K ও rainfall ঋণাত্মক হতে পারে না; temperature -30–60°C, humidity 0–100%, এবং pH 0–14 হতে হবে। প্রশিক্ষণের পর্যবেক্ষিত সীমার বাইরে থাকলে সতর্কতা দেখানো হয়।"
            if is_bangla
            else "N/P/K and rainfall cannot be negative; temperature must be -30–60°C, humidity 0–100%, and pH 0–14. Values outside observed training ranges receive a warning."
        )
    if intent == "deployment":
        return (
            "ওয়েবসাইট: https://agrowise-ai-samiul56.vercel.app এবং https://samiulislam56.github.io/Agrowise-Ai/ । API: https://agrowise-ai-api.onrender.com।"
            if is_bangla
            else "Website: https://agrowise-ai-samiul56.vercel.app and https://samiulislam56.github.io/Agrowise-Ai/. API: https://agrowise-ai-api.onrender.com."
        )
    if intent == "health":
        return (
            f"বর্তমান API process-এ model {'ready' if model is not None else 'unavailable'}। লাইভ health endpoint: /api/health।"
            if is_bangla
            else f"The model is {'ready' if model is not None else 'unavailable'} in this API process. Live health endpoint: /api/health."
        )
    if intent == "assistant":
        return (
            "আমি নিয়মভিত্তিক AgroWise সহায়ক; generative LLM নই। যাচাইকৃত model/system তথ্য দিই এবং সাতটি input সংগ্রহ করে একই trained model-এ prediction চালাই। Chat history সংরক্ষণ করি না।"
            if is_bangla
            else "I am a rule-based AgroWise assistant, not a generative LLM. I answer verified model/system questions and collect seven inputs for the same trained model. Chat history is not stored."
        )
    return (
        "আমি শুধু AgroWise-এর model, এই website/API এবং trained model-এর prediction নিয়ে উত্তর দিই। মডেলের বাইরে প্রশ্ন করবেন না।"
        if is_bangla
        else "I only answer questions about AgroWise, this website/API, and predictions from the trained model. Please keep questions within that scope."
    )


def build_chat_prediction_prompt(
    language: str, missing: list[str], errors: dict[str, str]
) -> str:
    is_bangla = language == "bn"
    names = CHAT_FEATURE_NAMES[language]
    if errors:
        feature, error = next(iter(errors.items()))
        readable_error = error
        if is_bangla:
            readable_error = {
                "Enter a numeric value.": "একটি সংখ্যামান দিন।",
                "Value must be finite.": "সসীম সংখ্যামান দিন।",
                "Must be at least 0.": "মান ০ বা তার বেশি হতে হবে।",
                "Must be no more than 100.": "মান ১০০ বা তার কম হতে হবে।",
                "Must be no more than 14.": "মান ১৪ বা তার কম হতে হবে।",
                "Must be at least -30.": "মান -৩০ বা তার বেশি হতে হবে।",
                "Must be no more than 60.": "মান ৬০ বা তার কম হতে হবে।",
            }.get(error, error)
        feature_name = f"{names[feature]} ({feature})"
        return (
            f"{feature_name}-এর মান গ্রহণযোগ্য নয়: {readable_error} আবার সঠিক মানটি দিন।"
            if is_bangla
            else f"The value for {feature_name} is invalid: {readable_error} Please send a valid value."
        )

    missing_text = ", ".join(
        f"{names[feature]} ({feature})" for feature in missing
    )
    if len(missing) == len(FEATURES):
        return (
            "পূর্বাভাসের জন্য সাতটি মানই দিন: " + missing_text +
            "। একসাথে বা একবারে একটি করে লিখুন; যেমন N=94, P=45, K=42, temperature=24.5, humidity=81, pH=6.4, rainfall=210।"
            if is_bangla
            else "Please provide all seven values: " + missing_text +
            ". Send them together or one at a time; for example N=94, P=45, K=42, temperature=24.5, humidity=81, pH=6.4, rainfall=210."
        )
    next_feature = missing[0]
    next_name = f"{names[next_feature]} ({next_feature})"
    return (
        f"এখন {next_name}-এর মান দিন। এখনো বাকি: {missing_text}।"
        if is_bangla
        else f"Please provide {next_name} next. Still needed: {missing_text}."
    )


def build_chat_state(
    active: bool,
    inputs: dict[str, float],
    errors: dict[str, str] | None = None,
) -> dict[str, Any]:
    missing = [feature for feature in FEATURES if feature not in inputs]
    return {
        "active": active,
        "inputs": inputs,
        "missing_features": missing,
        "awaiting_feature": missing[0] if active and missing else None,
        "errors": errors or {},
    }


@app.post("/api/chat")
def chat():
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

    payload = request.get_json(silent=True)
    if not isinstance(payload, dict):
        return (
            jsonify(
                {
                    "success": False,
                    "error": "invalid_input",
                    "message": "Request body must be a JSON object.",
                }
            ),
            400,
        )
    allowed_fields = {
        "message",
        "language",
        "prediction_active",
        "prediction_inputs",
    }
    unexpected = [key for key in payload if key not in allowed_fields]
    if unexpected:
        return (
            jsonify(
                {
                    "success": False,
                    "error": "invalid_input",
                    "message": f"Unexpected fields: {', '.join(map(str, unexpected))}.",
                }
            ),
            400,
        )

    message = payload.get("message")
    if not isinstance(message, str) or not message.strip() or len(message) > 400:
        return (
            jsonify(
                {
                    "success": False,
                    "error": "invalid_message",
                    "message": "Message must contain 1 to 400 characters.",
                }
            ),
            400,
        )

    language = payload.get("language")
    if language is None:
        language = "bn" if re.search(r"[\u0980-\u09ff]", message) else "en"
    if language not in {"bn", "en"}:
        return (
            jsonify(
                {
                    "success": False,
                    "error": "invalid_language",
                    "message": "language must be 'bn' or 'en'.",
                }
            ),
            400,
        )

    prediction_active = payload.get("prediction_active", False)
    if not isinstance(prediction_active, bool):
        return (
            jsonify(
                {
                    "success": False,
                    "error": "invalid_prediction_state",
                    "message": "prediction_active must be a boolean.",
                }
            ),
            400,
        )
    inputs, context_errors = validate_chat_context(payload.get("prediction_inputs", {}))
    if context_errors:
        return (
            jsonify(
                {
                    "success": False,
                    "error": "invalid_prediction_state",
                    "message": "prediction_inputs contains invalid values.",
                    "fields": context_errors,
                }
            ),
            400,
        )
    assert inputs is not None
    if inputs and not prediction_active:
        return (
            jsonify(
                {
                    "success": False,
                    "error": "invalid_prediction_state",
                    "message": "prediction_active must be true when prediction_inputs are supplied.",
                }
            ),
            400,
        )

    intent = classify_chat_intent(message.strip())
    state = build_chat_state(prediction_active, inputs)
    if intent == "out_of_scope":
        return jsonify(
            {
                "success": True,
                "intent": "out_of_scope",
                "reply": chat_fact_answer("out_of_scope", language),
                "prediction_state": state,
                "prediction": None,
            }
        )
    if intent == "cancel" and prediction_active:
        return jsonify(
            {
                "success": True,
                "intent": "cancel",
                "reply": (
                    "পূর্বাভাসের ইনপুট সংগ্রহ বন্ধ করা হয়েছে।"
                    if language == "bn"
                    else "Prediction input collection has been cancelled."
                ),
                "prediction_state": build_chat_state(False, {}),
                "prediction": None,
            }
        )

    parsed_values = extract_chat_values(
        message.strip(),
        inputs,
        allow_unlabeled=prediction_active or intent == "prediction",
    )
    if parsed_values and intent in {None, "features"}:
        intent = "prediction"
    if intent and intent not in {"prediction", "cancel"}:
        return jsonify(
            {
                "success": True,
                "intent": intent,
                "reply": chat_fact_answer(intent, language),
                "prediction_state": state,
                "prediction": None,
            }
        )
    if not prediction_active and intent != "prediction" and not parsed_values:
        return jsonify(
            {
                "success": True,
                "intent": "out_of_scope",
                "reply": chat_fact_answer("out_of_scope", language),
                "prediction_state": build_chat_state(False, {}),
                "prediction": None,
            }
        )

    collected = dict(inputs)
    value_errors: dict[str, str] = {}
    for feature, value in parsed_values.items():
        numeric_value, error = validate_feature_value(feature, value)
        if error:
            collected.pop(feature, None)
            value_errors[feature] = error
        else:
            assert numeric_value is not None
            collected[feature] = numeric_value

    missing = [feature for feature in FEATURES if feature not in collected]
    if value_errors or missing:
        return jsonify(
            {
                "success": True,
                "intent": "prediction",
                "reply": build_chat_prediction_prompt(language, missing, value_errors),
                "prediction_state": build_chat_state(True, collected, value_errors),
                "prediction": None,
            }
        )

    validated, errors = validate_input(collected)
    if errors or validated is None:
        return jsonify(
            {
                "success": True,
                "intent": "prediction",
                "reply": build_chat_prediction_prompt(language, FEATURES, errors),
                "prediction_state": build_chat_state(True, collected, errors),
                "prediction": None,
            }
        )
    if model is None:
        return (
            jsonify(
                {
                    "success": False,
                    "error": "model_unavailable",
                    "message": model_load_error or "Model is unavailable.",
                    "reply": (
                        "প্রশিক্ষিত মডেলটি এখন চালু নেই; এই মুহূর্তে পূর্বাভাস তৈরি করা যায়নি।"
                        if language == "bn"
                        else "The trained model is currently unavailable, so no prediction was made."
                    ),
                    "prediction_state": build_chat_state(True, validated),
                    "prediction": None,
                }
            ),
            503,
        )

    try:
        prediction = build_prediction_result(validated)
    except Exception as exc:
        logger.exception("Chat prediction failed.")
        return (
            jsonify(
                {
                    "success": False,
                    "error": "prediction_failed",
                    "message": f"Prediction failed: {type(exc).__name__}.",
                    "prediction_state": build_chat_state(True, validated),
                    "prediction": None,
                }
            ),
            500,
        )

    predicted_crop = prediction["predicted_crop"]
    probability = prediction["probability"]
    confidence = (
        f"{probability * 100:.1f}%"
        if isinstance(probability, (int, float))
        else ("পাওয়া যায়নি" if language == "bn" else "unavailable")
    )
    reply = (
        f"সংরক্ষিত {prediction['model']} মডেলের পূর্বাভাস: {predicted_crop}। ভোট-শেয়ার: {confidence}। এটি ফলন বা বাস্তব উপযোগিতার নিশ্চয়তা নয়; স্থানীয় কৃষি বিশেষজ্ঞের সঙ্গে যাচাই করুন।"
        if language == "bn"
        else f"Prediction from the saved {prediction['model']} model: {predicted_crop}. Model vote share: {confidence}. This is not a yield or field-suitability guarantee; verify with a local agricultural expert."
    )
    return jsonify(
        {
            "success": True,
            "intent": "prediction",
            "reply": reply,
            "prediction_state": build_chat_state(False, {}),
            "prediction": prediction,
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
