from fastapi.testclient import TestClient

from app.config import Settings, get_settings
from app.main import app


client = TestClient(app)


def test_health() -> None:
    response = client.get("/health")

    assert response.status_code == 200
    assert response.json() == {"status": "ok"}


def test_estimate_request_validation() -> None:
    response = client.post("/api/estimate-requests", json={"name": "A"})

    assert response.status_code == 422


def test_estimate_request_without_smtp() -> None:
    response = client.post(
        "/api/estimate-requests",
        json={
            "name": "Carlos Flores",
            "phone": "555-123-4567",
            "email": "client@example.com",
            "service_type": "Kitchen remodeling",
            "description": "I need an estimate for a kitchen update with cabinets and paint.",
            "address_or_area": "Local area",
            "contact_preference": "either",
            "preferred_language": "en",
        },
    )

    assert response.status_code == 200
    assert response.json()["ok"] is True
    assert response.json()["email_sent"] is False


def test_contact_request_without_smtp() -> None:
    response = client.post(
        "/api/contact",
        json={
            "name": "Maria Garcia",
            "phone": "555-555-5555",
            "email": "maria@example.com",
            "message": "Please contact me about exterior painting for my property.",
            "preferred_language": "es",
        },
    )

    assert response.status_code == 200
    assert response.json()["ok"] is True


def test_estimate_request_smtp_failure_is_accepted(monkeypatch) -> None:
    class FailingSMTP:
        def __init__(self, *_args, **_kwargs) -> None:
            pass

        def __enter__(self) -> "FailingSMTP":
            return self

        def __exit__(self, *_args) -> None:
            pass

        def starttls(self) -> None:
            pass

        def login(self, *_args) -> None:
            pass

        def send_message(self, *_args) -> None:
            raise OSError("smtp unavailable")

    settings = Settings(
        smtp_host="smtp.example.com",
        smtp_username="mailer",
        smtp_password="secret",
        smtp_from="noreply@example.com",
        estimate_recipient_email="owner@example.com",
    )

    monkeypatch.setattr("app.email_service.smtplib.SMTP", FailingSMTP)
    app.dependency_overrides[get_settings] = lambda: settings

    try:
        response = client.post(
            "/api/estimate-requests",
            json={
                "name": "Carlos Flores",
                "phone": "555-123-4567",
                "email": "client@example.com",
                "service_type": "Kitchen remodeling",
                "description": "I need an estimate for a kitchen update with cabinets and paint.",
                "address_or_area": "Local area",
                "contact_preference": "either",
                "preferred_language": "en",
            },
        )
    finally:
        app.dependency_overrides.clear()

    assert response.status_code == 200
    assert response.json()["ok"] is True
    assert response.json()["email_sent"] is False


def test_cors_origins_are_environment_specific() -> None:
    dev_settings = Settings(frontend_origin="https://example.com")
    prod_settings = Settings(
        app_env="production",
        frontend_origin="https://example.com",
        cors_origins=["https://cfremodelingsolutions.com"],
    )

    assert "http://localhost:5173" in dev_settings.allowed_cors_origins
    assert prod_settings.allowed_cors_origins == ["https://cfremodelingsolutions.com"]
