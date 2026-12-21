"""Development only. Serve synthetic responses without fetching the submitted URL."""
import json
from pathlib import Path
from typing import Literal

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

from app.models import ErrorResponse, ScanRequest, ScanResponse

EXAMPLES = Path(__file__).resolve().parents[1] / "docs" / "examples"
Scenario = Literal["success", "clean", "invalid-url", "error", "timeout"]
app = FastAPI(title="Atalaya UI fixtures")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_methods=["POST"],
    allow_headers=["Content-Type"],
)


@app.post(
    "/{scenario}/scan",
    responses={500: {"model": ErrorResponse}, 504: {"model": ErrorResponse}},
)
def preview(scenario: Scenario, request: ScanRequest) -> ScanResponse:
    body = (EXAMPLES / f"scan-{scenario}.json").read_text(encoding="utf-8")
    if scenario == "invalid-url":
        raise HTTPException(422, detail=json.loads(body)["detail"])
    if scenario in ("error", "timeout"):
        error = ErrorResponse.model_validate_json(body)
        raise HTTPException(504 if scenario == "timeout" else 500, detail=error.detail)
    return ScanResponse.model_validate_json(body)
