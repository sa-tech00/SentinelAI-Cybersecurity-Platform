from datetime import datetime, timedelta, timezone
from sqlalchemy import select
from sqlalchemy.orm import Session
from app.models.security_event import SecurityEvent
from app.models.alert import Alert

def evaluate_event(db: Session, event: SecurityEvent) -> list[Alert]:
    """Small, explainable starter rules. Not a production detection engine."""
    created: list[Alert] = []

    if event.severity == "critical":
        created.append(Alert(
            event_id=event.id,
            title="Critical security event reported",
            severity="critical",
            explanation="The submitted event was marked critical. Analyst review is required."
        ))

    if event.event_type.lower() in {"failed_login", "login_failure"} and event.source_ip:
        cutoff = datetime.now(timezone.utc) - timedelta(minutes=10)
        recent = db.scalars(
            select(SecurityEvent).where(
                SecurityEvent.source_ip == event.source_ip,
                SecurityEvent.event_type.in_(["failed_login", "login_failure"]),
                SecurityEvent.created_at >= cutoff
            )
        ).all()
        if len(recent) >= 5:
            created.append(Alert(
                event_id=event.id,
                title="Repeated failed login attempts",
                severity="high",
                explanation=f"{len(recent)} failed-login events from {event.source_ip} were observed in the last ten minutes."
            ))

    db.add_all(created)
    return created
