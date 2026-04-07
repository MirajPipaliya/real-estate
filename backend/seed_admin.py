import asyncio
from motor.motor_asyncio import AsyncIOMotorClient
from passlib.context import CryptContext
import uuid
import sys
import os

# Add the parent directory to the system path to allow importing 'core'
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from core.settings import settings

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

async def seed():
    client = AsyncIOMotorClient(settings.MONGO_URL)
    db = client[settings.DATABASE_NAME]
    
    # Check if admin exists
    existing = await db["users"].find_one({"email": "admin@gravity.com"})
    if existing:
        await db["users"].delete_many({"email": "admin@gravity.com"})
        
    import bcrypt
    hashed = bcrypt.hashpw(b"admin123", bcrypt.gensalt()).decode('utf-8')
    new_user = {
        "_id": str(uuid.uuid4()),
        "email": "admin@gravity.com",
        "full_name": "System Admin",
        "role": "admin",
        "is_active": True,
        "hashed_password": hashed
    }
    
    await db["users"].insert_one(new_user)
    print("Admin seeded successfully")

if __name__ == "__main__":
    asyncio.run(seed())
