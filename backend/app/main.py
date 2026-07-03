from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from .data import PRODUCTS
from .schemas import CheckoutPayload, Product

app = FastAPI(title="Sunny Store API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "https://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/products", response_model=list[Product])
def list_products():
    return PRODUCTS


@app.post("/checkout")
def checkout(payload: CheckoutPayload):
    for item in payload.items:
        product = next((p for p in PRODUCTS if p["id"] == item.product_id), None)
        if not product:
            raise HTTPException(status_code=400, detail=f"Unknown product id {item.product_id}")

    return {
        "message": "Order received",
        "subtotal": sum(
            next(p["price"] for p in PRODUCTS if p["id"] == item.product_id) * item.quantity
            for item in payload.items
        ),
    }
