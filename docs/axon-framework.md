# AXON Clinical Framework

## Clinical Objectives
- Reduce nurse cognitive load through prioritized alerts.
- Improve patient safety by surfacing high-acuity deterioration signals.
- Centralize operations with assignment-aware patient monitoring.

## Intelligence Domains
1. **Patient Monitoring**: trend and status visualization.
2. **Nurse Workload Management**: assignment mapping and staffing visibility.
3. **Clinical Alerts**: severity-based event detection and acknowledgement pipeline.
4. **Decision Support**: dashboard context for shift-level action planning.

## Module Breakdown
- `frontend/src/components`: reusable patient, alert, and navigation modules.
- `backend/src/controllers`: HTTP orchestration and response shaping.
- `backend/src/services`: business logic and data access abstraction.
- `database/schema.sql`: relational model supporting core workflows.
