import json

import pytest
from fastapi.testclient import TestClient
from pydantic import ValidationError

from app.main import app
from app.models import ScanResponse
from mock_api import EXAMPLES, app as mock_app

preview = TestClient(mock_app)
client = TestClient(app)
payload = {"url": "https://example.com"}


@pytest.mark.parametrize("scenario,code", [
    ("success", 200), ("clean", 200), ("invalid-url", 422),
    ("error", 500), ("timeout", 504),
])
def test_examples_match_http_responses(scenario, code):
    response = preview.post(f"/{scenario}/scan", json=payload)
    assert response.status_code == code
    data = response.json()
    assert data == json.loads((EXAMPLES / f"scan-{scenario}.json").read_text())
    if code == 200:
        assert data["status"] == "completed"
        assert bool(data["findings"]) == (scenario == "success")
    elif code == 422:
        assert data["detail"][0]["msg"]


def test_placeholder_is_distinct_from_completed():
    response = client.post("/scan", json=payload)
    assert response.json() == {
        "url": "https://example.com/", "status": "not_implemented", "findings": []
    }
    assert client.post("/success/scan", json=payload).status_code == 404
    assert client.post("/scan", json={"url": "ftp://example.com"}).status_code == 422


def test_invalid_finding_states():
    data = preview.post("/success/scan", json=payload).json()
    with pytest.raises(ValidationError):
        ScanResponse.model_validate({**data, "status": "not_implemented"})
    data["findings"][0]["severity"] = "urgent"
    with pytest.raises(ValidationError):
        ScanResponse.model_validate(data)


def test_vite_preflight():
    origin = "http://localhost:5173"
    result = preview.options("/clean/scan", headers={
        "Origin": origin,
        "Access-Control-Request-Method": "POST",
        "Access-Control-Request-Headers": "content-type",
    })
    assert result.headers["access-control-allow-origin"] == origin
