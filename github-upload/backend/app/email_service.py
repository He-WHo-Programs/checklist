import logging
import smtplib
from email.message import EmailMessage

from app.config import Settings
from app.models import ContactRequest, EstimateRequest

logger = logging.getLogger(__name__)


def _message_body(payload: EstimateRequest | ContactRequest) -> str:
    lines = []
    for key, value in payload.model_dump().items():
        if value:
            label = key.replace("_", " ").title()
            lines.append(f"{label}: {value}")
    return "\n".join(lines)


def send_notification(
    settings: Settings,
    subject: str,
    payload: EstimateRequest | ContactRequest,
) -> bool:
    if not settings.smtp_configured:
        logger.info("SMTP is not configured. Captured request locally: %s", payload.model_dump())
        return False

    message = EmailMessage()
    message["Subject"] = subject
    message["From"] = settings.smtp_from or ""
    message["To"] = settings.estimate_recipient_email or ""
    message.set_content(_message_body(payload))

    try:
        with smtplib.SMTP(settings.smtp_host, settings.smtp_port, timeout=15) as smtp:
            smtp.starttls()
            smtp.login(settings.smtp_username, settings.smtp_password)
            smtp.send_message(message)
    except (OSError, smtplib.SMTPException):
        logger.exception("SMTP delivery failed. Request was accepted but email was not sent.")
        return False

    return True
