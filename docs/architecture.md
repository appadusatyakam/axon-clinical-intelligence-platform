# AXON System Architecture

AXON is a full-stack clinical intelligence platform with separate frontend and backend services and a PostgreSQL persistence layer.

## Components
1. **Frontend (React + Vite)**: Dashboard UI for patient census and clinical alerts.
2. **Backend (Express API)**: REST endpoints, orchestration logic, and error handling.
3. **Database (PostgreSQL)**: normalized core entities for patients, nurses, assignments, and alerts.

## Data Flow
1. Clinician opens dashboard.
2. Frontend calls backend endpoints (`/health`, `/api/patients`, future alert endpoints).
3. Backend controller delegates to services for domain logic.
4. Services read/write data in PostgreSQL (currently represented with mock service data for patients).
5. Backend returns JSON payloads for rendering in dashboard modules.

## Deployment Model
- Frontend can be deployed as static assets via CDN.
- Backend runs as a containerized Node.js service behind a reverse proxy.
- PostgreSQL runs in managed DB or dedicated cluster with encrypted connections.
