# E-commerce Two-Page App

This repository bundles a two-page ecommerce experience:

- `frontend/`: React app created with Create React App. It renders a product catalog and a checkout page using client-side routing and shared cart state.
- `backend/`: FastAPI service that serves the product catalog and a simple checkout endpoint.

## Local development

1. Install dependencies and start the API:
   ```bash
   cd backend
   python -m venv .venv
   source .venv/bin/activate
   pip install -r requirements.txt
   uvicorn app.main:app --reload --port 8000
   ```
2. Start the React frontend in a second terminal:
   ```bash
   cd frontend
   npm install
   npm start
   ```
3. Open `http://localhost:3000` and explore the catalog and checkout workflow. The frontend reads the products from the backend and posts cart summaries during checkout.
