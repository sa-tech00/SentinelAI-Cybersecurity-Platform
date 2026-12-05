from fastapi import APIRouter, Depends, status
from sqlalchemy import select
from sqlalchemy.orm import Session
from app.database.connection import get_db
from app.models.security_event import SecurityEvent
from app.schemas.events import EventCreate, EventRead
from app.services.detection import evaluate_event

router = APIRouter(prefix="/events", tags=["Security Events"])

@router.post("", response_model=EventRead, status_code=status.HTTP_201_CREATED)
def create_event(payload: EventCreate, db: Session = Depends(get_db)):
    event = SecurityEvent(**payload.model_dump())
    db.add(event)
    db.flush()
    evaluate_event(db, event)
    db.commit()
    db.refresh(event)
    return event

@router.get("", response_model=list[EventRead])
def list_events(limit: int = 100, db: Session = Depends(get_db)):
    limit = max(1, min(limit, 500))
    return db.scalars(
        select(SecurityEvent).order_by(SecurityEvent.created_at.desc()).limit(limit)
    ).all()
