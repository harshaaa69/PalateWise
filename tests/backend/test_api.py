import sys
from pathlib import Path

from fastapi.testclient import TestClient

BACKEND_DIR = Path(__file__).resolve().parents[2] / "backend"
sys.path.insert(0, str(BACKEND_DIR))

from app.main import app

client = TestClient(app)


def test_root_endpoint():
    response = client.get("/")

    assert response.status_code == 200
    assert response.json()["name"] == "PalateWise"
    assert response.json()["status"] == "running"


def test_backend_health():
    response = client.get("/api/health")

    assert response.status_code == 200
    assert response.json()["status"] == "healthy"
    assert response.json()["service"] == "PalateWise API"


def test_database_health():
    response = client.get("/api/health/database")

    assert response.status_code == 200
    assert response.json()["status"] == "healthy"
    assert response.json()["database"] == "PostgreSQL"
    assert response.json()["connection"] == "active"


def test_cors_allowed_origin():
    response = client.get(
        "/api/health",
        headers={"Origin": "http://localhost:3000"}
    )

    assert response.status_code == 200
    assert response.headers["access-control-allow-origin"] == "http://localhost:3000"


def test_cors_disallowed_origin():
    response = client.get(
        "/api/health",
        headers={"Origin": "http://example.com"}
    )

    assert "access-control-allow-origin" not in response.headers


def test_invalid_endpoint():
    response = client.get("/api/invalid")

    assert response.status_code == 404