from fastapi.testclient import TestClient

from app.main import app

client = TestClient(app)


def test_health():
    response = client.get("/health")
    assert response.status_code == 200
    assert response.json() == {"status": "ok"}


def test_scan_placeholder():
    response = client.post("/scan", json={"url": "https://example.com"})
    assert response.status_code == 200
    assert response.json()["status"] == "not_implemented"


def test_scan_rejects_invalid_url():
    response = client.post("/scan", json={"url": "not-a-url"})
    assert response.status_code == 422
