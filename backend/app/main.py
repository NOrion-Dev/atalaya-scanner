from fastapi import FastAPI

from .models import ScanRequest, ScanResponse

app = FastAPI(title="Atalaya Scanner", version="0.1.0")


@app.get("/health")
def health():
    return {"status": "ok"}


@app.post("/scan", response_model=ScanResponse)
def scan(request: ScanRequest):
    # Placeholder: scanners (keys, Supabase, headers) will be added one by one.
    return ScanResponse(url=request.url, status="not_implemented", findings=[])
