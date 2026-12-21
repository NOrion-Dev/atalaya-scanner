"""Shared wire format for the API and local UI fixtures."""
from typing import Literal

from pydantic import BaseModel, Field, HttpUrl, model_validator

Severity = Literal["critical", "high", "medium", "low", "info"]
ScanStatus = Literal["not_implemented", "completed"]


class ScanRequest(BaseModel):
    url: HttpUrl


class Finding(BaseModel):
    id: str = Field(min_length=1)
    title: str = Field(min_length=1)
    severity: Severity
    description: str = Field(min_length=1)
    recommendation: str = Field(min_length=1)


class ScanResponse(BaseModel):
    url: HttpUrl
    status: ScanStatus
    findings: list[Finding]

    @model_validator(mode="after")
    def check_placeholder(self):
        if self.status == "not_implemented" and self.findings:
            raise ValueError("An unimplemented check cannot return findings")
        return self


class ErrorResponse(BaseModel):
    detail: str
