from fastapi import APIRouter, Depends
from sqlalchemy import select
from sqlalchemy.orm import Session
from app.database.connection import get_db
from app.models.alert import Alert
from app.schemas.events import AlertRead

router = APIRouter(prefix="/alerts", tags=["Alerts"])

@router.get("", response_model=list[AlertRead])
def list_alerts(limit: int = 100, db: Session = Depends(get_db)):
    limit = max(1, min(limit, 500))
    return db.scalars(
        select(Alert).order_by(Alert.created_at.desc()).limit(limit)
    ).all()
