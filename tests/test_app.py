import math

import pandas as pd
import pytest

import app as app_module

FEATURES = ["N", "P", "K", "temperature", "humidity", "ph", "rainfall"]
KNOWN_SCENARIOS = [
    (
        {
            "N": 94,
            "P": 45,
            "K": 42,
            "temperature": 24.5,
            "humidity": 81,
            "ph": 6.4,
            "rainfall": 210,
        },
        "rice",
    ),
    (
        {
            "N": 25,
            "P": 128,
            "K": 195,
            "temperature": 23.1,
            "humidity": 90.2,
            "ph": 5.9,
            "rainfall": 115,
        },
        "apple",
    ),
    (
        {
            "N": 110,
            "P": 45,
            "K": 35,
            "temperature": 26.5,
            "humidity": 55,
            "ph": 6.3,
            "rainfall": 155,
        },
        "coffee",
    ),
]
NEW_SCENARIOS = [
    {"N": 88, "P": 40, "K": 38, "temperature": 20.5, "humidity": 82, "ph": 6.2, "rainfall": 215},
    {"N": 18, "P": 125, "K": 198, "temperature": 22.4, "humidity": 87, "ph": 5.7, "rainfall": 118},
    {"N": 104, "P": 28, "K": 39, "temperature": 25.8, "humidity": 57, "ph": 6.1, "rainfall": 162},
    {"N": 38, "P": 65, "K": 22, "temperature": 26.1, "humidity": 74, "ph": 6.8, "rainfall": 52},
    {"N": 12, "P": 55, "K": 18, "temperature": 19.2, "humidity": 20, "ph": 6.3, "rainfall": 68},
]


@pytest.fixture()
def client():
    app_module.app.config.update(TESTING=True)
    with app_module.app.test_client() as test_client:
        yield test_client


def test_health_reports_loaded_model(client):
    response = client.get("/api/health")
    assert response.status_code == 200
    assert response.get_json()["model_ready"] is True


def test_pages_origin_can_call_api(client):
    response = client.get(
        "/api/health", headers={"Origin": "https://samiulislam56.github.io"}
    )
    assert response.headers["Access-Control-Allow-Origin"] == "https://samiulislam56.github.io"


def test_pages_origin_preflight_allows_prediction_post(client):
    response = client.options(
        "/api/predict",
        headers={
            "Origin": "https://samiulislam56.github.io",
            "Access-Control-Request-Method": "POST",
            "Access-Control-Request-Headers": "Content-Type",
        },
    )

    assert response.status_code == 200
    assert response.headers["Access-Control-Allow-Origin"] == "https://samiulislam56.github.io"
    assert "POST" in response.headers["Access-Control-Allow-Methods"]
    assert "Content-Type" in response.headers["Access-Control-Allow-Headers"]


@pytest.mark.parametrize(("inputs", "expected"), KNOWN_SCENARIOS)
def test_known_notebook_examples_use_exported_model(client, inputs, expected):
    response = client.post("/api/predict", json=inputs)
    body = response.get_json()

    assert response.status_code == 200
    assert body["predicted_crop"] == expected


@pytest.mark.parametrize("inputs", NEW_SCENARIOS)
def test_new_inputs_match_direct_model_prediction(client, inputs):
    response = client.post("/api/predict", json=inputs)
    expected = app_module.model.predict(
        pd.DataFrame([[inputs[name] for name in FEATURES]], columns=FEATURES)
    )[0]

    assert response.status_code == 200
    assert response.get_json()["predicted_crop"] == expected


@pytest.mark.parametrize(
    ("change", "field"),
    [
        ({"N": -1}, "N"),
        ({"P": -0.5}, "P"),
        ({"K": -4}, "K"),
        ({"rainfall": -2}, "rainfall"),
        ({"humidity": 100.1}, "humidity"),
        ({"humidity": -0.1}, "humidity"),
        ({"ph": 14.1}, "ph"),
        ({"ph": -0.1}, "ph"),
        ({"temperature": -30.1}, "temperature"),
        ({"temperature": 60.1}, "temperature"),
        ({"temperature": True}, "temperature"),
        ({"N": float("nan")}, "N"),
        ({"rainfall": float("inf")}, "rainfall"),
        ({"N": 10**400}, "N"),
        ({"temperature": "24"}, "temperature"),
    ],
)
def test_invalid_values_are_rejected(client, change, field):
    inputs = dict(KNOWN_SCENARIOS[0][0])
    inputs.update(change)

    response = client.post("/api/predict", json=inputs)

    assert response.status_code == 400
    assert field in response.get_json()["fields"]


def test_missing_and_unexpected_fields_are_rejected(client):
    inputs = dict(KNOWN_SCENARIOS[0][0])
    inputs.pop("rainfall")
    inputs["extra"] = 1

    response = client.post("/api/predict", json=inputs)

    assert response.status_code == 400
    assert "_request" in response.get_json()["fields"]


def test_non_json_request_is_rejected(client):
    response = client.post("/api/predict", data="N=1")
    assert response.status_code == 415


def test_out_of_training_range_is_allowed_with_warning(client):
    inputs = dict(KNOWN_SCENARIOS[0][0])
    inputs["N"] = 150

    response = client.post("/api/predict", json=inputs)

    assert response.status_code == 200
    assert any(item["feature"] == "N" for item in response.get_json()["warnings"])


def test_model_info_uses_actual_model_classes_and_importances(client):
    response = client.get("/api/model-info")
    body = response.get_json()

    assert response.status_code == 200
    assert body["crop_categories"] == [str(label) for label in app_module.model.classes_]
    assert math.isclose(
        sum(item["importance"] for item in body["feature_importance"]), 1.0
    )
    assert body["dataset"]["total_records"] == 2200


def test_unavailable_model_is_reported_without_fake_prediction(client, monkeypatch):
    monkeypatch.setattr(app_module, "model", None)
    monkeypatch.setattr(
        app_module,
        "model_load_error",
        "The trained model is unavailable. Check the server logs.",
    )

    health = client.get("/api/health")
    prediction = client.post("/api/predict", json=KNOWN_SCENARIOS[0][0])

    assert health.status_code == 503
    assert health.get_json()["model_ready"] is False
    assert health.get_json()["error"] == "The trained model is unavailable. Check the server logs."
    assert prediction.status_code == 503
    assert prediction.get_json()["error"] == "model_unavailable"
