# AXON Database

This schema models patient monitoring, nurse staffing, and alert routing for the AXON Clinical Intelligence Platform.

## Tables
- `patients`: demographic and acuity tracking for each monitored patient.
- `nurses`: staffing roster and shift metadata.
- `assignments`: many-to-many link between nurses and patients across time.
- `alerts`: clinical events tied to patients and optional active assignments.

## Apply schema
```bash
psql -d axon -f schema.sql
```
