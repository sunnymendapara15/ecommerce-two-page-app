# Backend API

This directory hosts the FastAPI-powered API for the Sunny Store demo.

## Quick start

```bash
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

The API exposes:

- `GET /products`: lists the catalog consumed by the React app.
- `POST /checkout`: accepts an email and a list of items, returning a confirmation payload.
