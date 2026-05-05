import logging

from fastapi import Depends, FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.config import Settings, get_settings
from app.email_service import send_notification
from app.models import ContactRequest, EstimateRequest, SubmissionResponse

logging.basicConfig(level=logging.INFO)

app = FastAPI(title="C&F Remodeling Solutions API", version="0.1.0")

settings = get_settings()
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.allowed_cors_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok"}


@app.post("/api/estimate-requests", response_model=SubmissionResponse)
def create_estimate_request(
    request: EstimateRequest,
    settings: Settings = Depends(get_settings),
) -> SubmissionResponse:
    email_sent = send_notification(settings, "New estimate request", request)
    return SubmissionResponse(
        ok=True,
        message="Estimate request received.",
        email_sent=email_sent,
    )


@app.post("/api/contact", response_model=SubmissionResponse)
def create_contact_request(
    request: ContactRequest,
    settings: Settings = Depends(get_settings),
) -> SubmissionResponse:
    email_sent = send_notification(settings, "New contact message", request)
    return SubmissionResponse(
        ok=True,
        message="Contact message received.",
        email_sent=email_sent,
    )
