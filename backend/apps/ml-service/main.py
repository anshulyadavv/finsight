"""
FinIQ ML Microservice
FastAPI service exposing categorization, anomaly detection, and spending prediction.
"""
from fastapi import FastAPI, HTTPException, Depends, Security
from fastapi.security.api_key import APIKeyHeader
from fastapi.middleware.cors import CORSMiddleware
import os
import hmac
import logging

from app.routes.categorize  import router as categorize_router
from app.routes.anomaly     import router as anomaly_router
from app.routes.predict     import router as predict_router
from app.routes.health      import router as health_router

logging.basicConfig(level=logging.INFO, format="%(levelname)s | %(name)s | %(message)s")
logger = logging.getLogger("finiq-ml")

IS_PROD = os.getenv("ENV", os.getenv("NODE_ENV", "development")).lower() == "production"
API_KEY = os.getenv("ML_API_KEY", "")

if IS_PROD and (not API_KEY or API_KEY == "ml-internal-key" or len(API_KEY) < 12):
    raise RuntimeError("FATAL: ML_API_KEY must be set to a strong non-default secret in production.")

if not API_KEY:
    API_KEY = "ml-internal-key"

# ── App ───────────────────────────────────────────────────────────────────────

app = FastAPI(
    title="FinIQ ML Service",
    description="NLP categorization, anomaly detection (Isolation Forest + Z-score), and ARIMA/Prophet forecasting.",
    version="1.0.0",
    docs_url=None if IS_PROD else "/docs",
    redoc_url=None if IS_PROD else "/redoc",
    openapi_url=None if IS_PROD else "/openapi.json",
)

# ── CORS ──────────────────────────────────────────────────────────────────────

raw_origins = os.getenv("ALLOWED_ORIGINS", "")
allowed_origins = [o.strip() for o in raw_origins.split(",") if o.strip()] if raw_origins else []

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=False,
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type", "X-API-Key"],
)

# ── API Key guard ──────────────────────────────────────────────────────────────

api_key_header = APIKeyHeader(name="X-API-Key", auto_error=False)

async def verify_api_key(key: str = Security(api_key_header)):
    if not key or not hmac.compare_digest(key, API_KEY):
        raise HTTPException(status_code=403, detail="Invalid API key")
    return key

# ── Routers ───────────────────────────────────────────────────────────────────

app.include_router(health_router)
app.include_router(categorize_router,  prefix="", dependencies=[Depends(verify_api_key)])
app.include_router(anomaly_router,     prefix="", dependencies=[Depends(verify_api_key)])
app.include_router(predict_router,     prefix="", dependencies=[Depends(verify_api_key)])
