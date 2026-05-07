# AXON API Specification

## Base URL
`http://localhost:4000`

## Endpoints

### `GET /health`
Returns platform health state.

**Response 200**
```json
{
  "status": "OK",
  "system": "AXON",
  "timestamp": "2026-05-07T00:00:00.000Z"
}
```

### `GET /api/patients`
Returns current monitored patient list.

**Response 200**
```json
{
  "data": [
    {
      "id": 1,
      "name": "Maria Chen",
      "room": "3A-12",
      "acuity": "High",
      "status": "Monitoring"
    }
  ]
}
```

## Error Format
```json
{
  "error": "Route not found",
  "path": "/invalid"
}
```
