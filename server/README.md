# FastAPI Backend

## Setup
```bash
uv venv
source .venv/bin/activate   # Windows: .venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

### Endpoint
- `POST /api/analyze?k=2.5&ecod=true&iforest=true`
  ```json
  {
    "rows": [
      {"timestamp":"2025-11-11 10:00:00","hr":78,"temp":36.7,"spo2":97.5}
    ]
  }
  ```