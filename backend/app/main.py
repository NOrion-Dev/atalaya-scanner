from fastapi import FastAPI
from pydantic import BaseModel, HttpUrl

app = FastAPI(title="Atalaya Scanner", version="0.1.0")


class ScanRequest(BaseModel):
    url: HttpUrl


@app.get("/health")
def health():
    return {"status": "ok"}


@app.post("/scan")
def scan(request: ScanRequest):
    # Placeholder: scanners (keys, Supabase, headers) will be added one by one.
    return {"url": str(request.url), "status": "not_implemented", "findings": []}
