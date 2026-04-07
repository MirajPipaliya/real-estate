from pydantic import BaseModel, Field
from typing import Optional, List
from datetime import datetime

class Address(BaseModel):
    street: str
    city: str
    state: str
    zip_code: str
    lat: float
    lng: float

class PropertyBase(BaseModel):
    title: str
    description: str
    price: float
    bedrooms: int
    bathrooms: float
    sqft: int
    address: Address
    property_type: str # House, Apartment, Land, Commercial
    status: str # For Sale, For Rent
    images: List[str] = []

class PropertyCreate(PropertyBase):
    pass

class PropertyInDB(PropertyBase):
    id: str = Field(alias="_id")
    agent_id: str
    is_approved: bool = False
    created_at: datetime = datetime.utcnow()

class PropertyOut(PropertyInDB):
    id: str
