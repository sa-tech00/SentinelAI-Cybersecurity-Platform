from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.core.config import settings
from app.database.connection import Base, engine
from app.models import security_event, alert  # noqa: F401 - register models
from app.api.routes import events, alerts

Base.metadata.create_all(bind=engine)

app = FastAPI(
    title=settings.app_name,
    description="AI-powered cybersecurity monitoring starter API",
    version="0.1.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[settings.frontend_origin],
    allow_credentials=True,
    allow_methods=["GET", "POST"],
    allow_headers=["*"],
)

app.include_router(events.router, prefix="/api/v1")
app.include_router(alerts.router, prefix="/api/v1")

@app.get("/", tags=["Health"])
def root():
    return {"name": settings.app_name, "status": "running", "docs": "/docs"}

@app.get("/api/v1/health", tags=["Health"])
def health():
    return {"status": "healthy"}
