# SentinelAI Architecture Notes

## Current data flow
Client -> FastAPI -> Pydantic validation -> SQLAlchemy -> Database.
On event creation, the rule-based detection service evaluates the event and stores any resulting alerts.

## Current limitations
- Detection rules are basic demonstrations, not production-grade.
- No authentication or authorization is implemented yet.
- No live network capture is implemented.
- No ML model is trained or deployed yet.
- No vulnerability scanner is included yet.
- SQLite is the default local database; PostgreSQL can be configured.

## Next implementation milestones
1. Add Alembic migrations and PostgreSQL configuration validation.
2. Add authentication, password hashing, and role-based access.
3. Add alert lifecycle endpoints and audit trail.
4. Add normalized log ingestion and parser tests.
5. Add offline PCAP import / authorized lab traffic analysis.
6. Add URL feature extraction and evaluated phishing classifier.
7. Add NVD CVE enrichment and asset inventory.
8. Add model evaluation, monitoring, and explainability.
