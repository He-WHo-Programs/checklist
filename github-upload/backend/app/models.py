from enum import StrEnum

from pydantic import BaseModel, EmailStr, Field, model_validator


class ContactPreference(StrEnum):
    phone = "phone"
    email = "email"
    either = "either"


class PreferredLanguage(StrEnum):
    es = "es"
    en = "en"


class EstimateRequest(BaseModel):
    name: str = Field(min_length=2, max_length=120)
    phone: str = Field(min_length=7, max_length=40)
    email: EmailStr | None = None
    service_type: str = Field(min_length=2, max_length=120)
    description: str = Field(min_length=10, max_length=2000)
    address_or_area: str | None = Field(default=None, max_length=240)
    contact_preference: ContactPreference = ContactPreference.either
    preferred_language: PreferredLanguage = PreferredLanguage.es


class ContactRequest(BaseModel):
    name: str = Field(min_length=2, max_length=120)
    phone: str | None = Field(default=None, min_length=7, max_length=40)
    email: EmailStr | None = None
    message: str = Field(min_length=10, max_length=2000)
    preferred_language: PreferredLanguage = PreferredLanguage.es

    @model_validator(mode="after")
    def require_phone_or_email(self) -> "ContactRequest":
        if not self.phone and not self.email:
            raise ValueError("Phone or email is required.")
        return self


class SubmissionResponse(BaseModel):
    ok: bool
    message: str
    email_sent: bool
