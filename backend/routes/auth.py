from fastapi import APIRouter, Depends, HTTPException, status, BackgroundTasks
from models.user import UserCreate, UserOut, UserInDB, Token, OTPVerify
from core.security import get_password_hash, verify_password, create_access_token
from core.settings import settings
from database import get_database
from motor.motor_asyncio import AsyncIOMotorDatabase
import uuid
import random
import smtplib
import ssl
from email.message import EmailMessage

router = APIRouter()

# In-memory OTP store for simplicity (email -> OTP)
# In production, use Redis or MongoDB with TTL
otp_store = {}

def send_otp_email(to_email: str, otp: str):
    if not settings.EMAIL_USER or not settings.EMAIL_PASS:
        print(f"Skipping SMTP since no creds provided. OTP for {to_email} is {otp}")
        return

    msg = EmailMessage()
    msg['Subject'] = 'Your Gravity Real Estate Verification Code'
    msg['From'] = settings.EMAIL_USER
    msg['To'] = to_email
    
    body = f"""\
    Welcome to Gravity Real Estate!
    
    Your verification code is: {otp}
    
    Please enter this code on the verification page to activate your account.
    If you did not request this code, please ignore this email.
    """
    msg.set_content(body)

    context = ssl.create_default_context()
    try:
        with smtplib.SMTP_SSL("smtp.gmail.com", 465, context=context) as server:
            server.login(settings.EMAIL_USER, settings.EMAIL_PASS)
            server.send_message(msg)
            print(f"Successfully sent OTP to {to_email}")
    except Exception as e:
        print(f"Error sending email: {e}")

@router.post("/register")
async def register(user: UserCreate, background_tasks: BackgroundTasks, db: AsyncIOMotorDatabase = Depends(get_database)):
    # Check existing user
    existing_user = await db["users"].find_one({"email": user.email})
    if existing_user:
        raise HTTPException(status_code=400, detail="Email already registered")
    
    # Generate OTP
    otp = str(random.randint(100000, 999999))
    otp_store[user.email] = otp
    
    background_tasks.add_task(send_otp_email, user.email, otp)
    
    # Create inactive user
    new_user = UserInDB(
        _id=str(uuid.uuid4()),
        email=user.email,
        full_name=user.full_name,
        role=user.role,
        is_active=False,
        hashed_password=get_password_hash(user.password)
    )
    
    await db["users"].insert_one(new_user.model_dump(by_alias=True))
    return {"message": "User registered. Please check email for OTP."}

@router.post("/verify-otp")
async def verify_otp(payload: OTPVerify, db: AsyncIOMotorDatabase = Depends(get_database)):
    valid_otp = otp_store.get(payload.email)
    if not valid_otp or valid_otp != payload.otp:
        raise HTTPException(status_code=400, detail="Invalid or expired OTP")
    
    del otp_store[payload.email]
    
    await db["users"].update_one(
        {"email": payload.email},
        {"$set": {"is_active": True}}
    )
    return {"message": "Account activated successfully."}

@router.post("/login", response_model=Token)
async def login(user_data: dict, db: AsyncIOMotorDatabase = Depends(get_database)):
    email = user_data.get("email")
    password = user_data.get("password")
    
    user = await db["users"].find_one({"email": email})
    if not user or not verify_password(password, user["hashed_password"]):
        raise HTTPException(status_code=400, detail="Incorrect email or password")
    
    if not user.get("is_active"):
        raise HTTPException(status_code=400, detail="Account not activated")
    
    access_token = create_access_token(data={"sub": user["email"], "role": user["role"], "id": user["_id"]})
    return {"access_token": access_token, "token_type": "bearer"}

@router.get("/users")
async def get_all_users(db: AsyncIOMotorDatabase = Depends(get_database)):
    # In a real app, protect this with an Admin Dependency
    users = await db["users"].find().to_list(1000)
    for u in users:
        if "_id" in u:
            u["id"] = str(u["_id"])
            del u["_id"]
        if "hashed_password" in u:
            del u["hashed_password"]
    return users

@router.delete("/users/{user_id}")
async def delete_user(user_id: str, db: AsyncIOMotorDatabase = Depends(get_database)):
    from bson import ObjectId
    
    query = {"$or": [{"_id": user_id}]}
    try:
        if len(user_id) == 24:
            query["$or"].append({"_id": ObjectId(user_id)})
    except Exception:
        pass
        
    result = await db["users"].delete_one(query)
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="User not found")
    return {"message": "User deleted successfully"}
