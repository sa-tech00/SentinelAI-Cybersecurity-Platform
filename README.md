# SentinelAI

AI-Powered Cybersecurity Threat Detection & Security Monitoring Platform.

This starter repository includes:
- React + Vite dashboard
- Python FastAPI backend
- SQLAlchemy database layer (SQLite by default; PostgreSQL supported)
- Security event ingestion and listing
- Basic explainable rule-based alert generation
- Modular placeholders for five planned detection engines

## Requirements
- Python 3.10+
- Node.js 18+
- npm
- VS Code

## 1. Start the backend (Windows PowerShell)

```powershell
cd backend
py -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install --upgrade pip
pip install -r requirements.txt
Copy-Item .env.example .env
uvicorn app.main:app --reload
```

Backend: http://127.0.0.1:8000  
Swagger API docs: http://127.0.0.1:8000/docs

The default database is SQLite and is created automatically at `backend/sentinelai.db`.

## 2. Start the frontend

Open a second VS Code terminal:

```powershell
cd frontend
npm install
Copy-Item .env.example .env
npm run dev
```

Frontend: http://localhost:5173

## 3. Try it
- Open the dashboard.
- Use the **Generate demo events** button to create clearly labelled demo data.
- View generated alerts in the Alerts panel.
- Use Swagger to explore `POST /api/v1/events` and `GET /api/v1/events`.

## 4. PostgreSQL (optional)
Create a PostgreSQL database, then edit `backend/.env`:

```env
DATABASE_URL=postgresql+psycopg://postgres:YOUR_PASSWORD@localhost:5432/sentinelai_db
```

Install the PostgreSQL driver (already included in requirements):

```powershell
pip install "psycopg[binary]"
```

Restart FastAPI. Never commit `.env` or real credentials.

## Current detection rules
This starter includes deliberately simple demonstration rules:
- Five or more failed logins from the same source IP within ten minutes.
- A critical-severity event creates an alert.

These are not a production IDS or a substitute for a SIEM. Tune and validate rules against authorized lab data before relying on them.

## Planned modules
1. Threat detection
2. Network intrusion detection
3. Phishing and malicious URL analysis
4. Security log analysis
5. Vulnerability assessment and CVE intelligence

## Safety
Only ingest data from systems and networks you own or are authorized to monitor. The starter does not scan networks, block traffic, or perform automated remediation.
