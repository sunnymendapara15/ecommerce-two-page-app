from pydantic import BaseModel, EmailStr, Field
from typing import List


class Product(BaseModel):
    id: int
    title: str
    description: str
    price: float
    image: str


class CartItem(BaseModel):
    product_id: int
    quantity: int = Field(..., gt=0)


class CheckoutPayload(BaseModel):
    email: EmailStr
    items: List[CartItem]
