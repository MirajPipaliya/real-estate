from fastapi import APIRouter, Depends, HTTPException, Query, UploadFile, File
from typing import List, Optional
from models.property import PropertyCreate, PropertyOut, PropertyInDB
from database import get_database
from core.security import verify_password
from motor.motor_asyncio import AsyncIOMotorDatabase
import uuid
import os
import shutil

router = APIRouter()

UPLOAD_DIR = "uploads"
if not os.path.exists(UPLOAD_DIR):
    os.makedirs(UPLOAD_DIR)

# Usually would have specific auth dependencies here, using simple logic for mock purposes

@router.get("/", response_model=List[PropertyOut])
async def list_properties(
    db: AsyncIOMotorDatabase = Depends(get_database),
    property_type: Optional[str] = None,
    status: Optional[str] = None,
    min_price: Optional[float] = None,
    max_price: Optional[float] = None
):
    query = {}
    if property_type:
        query["property_type"] = property_type
    if status:
        query["status"] = status
    if min_price is not None:
        query["price"] = {"$gte": min_price}
        if max_price is not None:
            query["price"]["$lte"] = max_price
    elif max_price is not None:
        query["price"] = {"$lte": max_price}
        
    cursor = db["properties"].find(query)
    properties = await cursor.to_list(length=100)
    return properties

@router.post("/", response_model=PropertyOut)
async def create_property(
    property: PropertyCreate,
    agent_id: str = Query(..., description="Simulated authenticated user ID"),
    db: AsyncIOMotorDatabase = Depends(get_database)
):
    new_property = PropertyInDB(
        _id=str(uuid.uuid4()),
        **property.model_dump(),
        agent_id=agent_id,
        is_approved=True # Auto approve for demo
    )
    
    await db["properties"].insert_one(new_property.model_dump(by_alias=True))
    return new_property

@router.post("/{property_id}/images")
async def upload_property_image(
    property_id: str,
    files: List[UploadFile] = File(...),
    db: AsyncIOMotorDatabase = Depends(get_database)
):
    property = await db["properties"].find_one({"_id": property_id})
    if not property:
        raise HTTPException(status_code=404, detail="Property not found")
        
    image_paths = []
    for file in files[:10]: # Max 10 images
        file_path = f"{UPLOAD_DIR}/{uuid.uuid4()}_{file.filename}"
        with open(file_path, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)
        image_paths.append(file_path)
        
    # Append to existing
    updated_images = property.get("images", []) + image_paths
    
    await db["properties"].update_one(
        {"_id": property_id},
        {"$set": {"images": updated_images}}
    )
    
    return {"message": "Images uploaded", "images": updated_images}

@router.get("/{property_id}", response_model=PropertyOut)
async def get_property(property_id: str, db: AsyncIOMotorDatabase = Depends(get_database)):
    property = await db["properties"].find_one({"_id": property_id})
    if not property:
        raise HTTPException(status_code=404, detail="Property not found")
    return property

@router.delete("/{property_id}")
async def delete_property(property_id: str, db: AsyncIOMotorDatabase = Depends(get_database)):
    from bson import ObjectId
    query = {"$or": [{"_id": property_id}]}
    try:
        if len(property_id) == 24:
            query["$or"].append({"_id": ObjectId(property_id)})
    except Exception:
        pass
        
    result = await db["properties"].delete_one(query)
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Property not found")
    return {"message": "Property deleted"}
