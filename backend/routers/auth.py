"""
routers/auth.py — Authentication: Mobile OTP, Email+Password, Google OAuth
"""
from fastapi import APIRouter, Depends, HTTPException, status, BackgroundTasks
from pydantic import BaseModel, EmailStr
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
import random, string

from db.session import get_db
from db.redis_client import set_otp, verify_otp
from models.models import User, AuthProvider
from utils.security import hash_password, verify_password, create_access_token
from utils.config import settings

router = APIRouter()


# ── Schemas ──────────────────────────────────────────────────────────────────

class SendOTPRequest(BaseModel):
    phone: str

class VerifyOTPRequest(BaseModel):
    phone: str
    otp: str
    remember_me: bool = True

class EmailLoginRequest(BaseModel):
    email: EmailStr
    password: str
    remember_me: bool = True

class EmailRegisterRequest(BaseModel):
    email: EmailStr
    password: str
    name: str | None = None

class GoogleAuthRequest(BaseModel):
    id_token: str
    remember_me: bool = True

class AuthResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user_id: int
    name: str | None
    language: str


# ── Helpers ───────────────────────────────────────────────────────────────────

def _generate_otp() -> str:
    return "".join(random.choices(string.digits, k=6))


async def _send_sms(phone: str, otp: str):
    """Send OTP via Twilio SMS (no-op in dev if keys not set)."""
    if not settings.TWILIO_ACCOUNT_SID:
        print(f"[DEV] OTP for {phone}: {otp}")
        return
    from twilio.rest import Client
    client = Client(settings.TWILIO_ACCOUNT_SID, settings.TWILIO_AUTH_TOKEN)
    client.messages.create(
        body=f"Your KisanSetu OTP is: {otp}. Valid for 5 minutes.",
        from_=settings.TWILIO_PHONE,
        to=f"+91{phone.lstrip('+').lstrip('91')}",
    )


# ── Routes ────────────────────────────────────────────────────────────────────

@router.post("/send-otp")
async def send_otp(req: SendOTPRequest, background_tasks: BackgroundTasks):
    otp = _generate_otp()
    await set_otp(req.phone, otp, expire=300)
    background_tasks.add_task(_send_sms, req.phone, otp)
    return {"message": "OTP sent", "phone": req.phone}


@router.post("/verify-otp", response_model=AuthResponse)
async def verify_otp_route(req: VerifyOTPRequest, db: AsyncSession = Depends(get_db)):
    valid = await verify_otp(req.phone, req.otp)
    if not valid:
        raise HTTPException(status_code=400, detail="Invalid or expired OTP")

    result = await db.execute(select(User).where(User.phone == req.phone))
    user = result.scalar_one_or_none()
    if not user:
        user = User(phone=req.phone, auth_provider=AuthProvider.PHONE)
        db.add(user)
        await db.commit()
        await db.refresh(user)

    token = create_access_token(user.id, req.remember_me)
    return AuthResponse(access_token=token, user_id=user.id, name=user.name, language=user.language)


@router.post("/register", response_model=AuthResponse)
async def register(req: EmailRegisterRequest, db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(User).where(User.email == req.email))
    if result.scalar_one_or_none():
        raise HTTPException(status_code=400, detail="Email already registered")
    user = User(
        email=req.email,
        hashed_password=hash_password(req.password),
        name=req.name,
        auth_provider=AuthProvider.EMAIL,
    )
    db.add(user)
    await db.commit()
    await db.refresh(user)
    token = create_access_token(user.id, remember_me=True)
    return AuthResponse(access_token=token, user_id=user.id, name=user.name, language=user.language)


@router.post("/login", response_model=AuthResponse)
async def login(req: EmailLoginRequest, db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(User).where(User.email == req.email))
    user = result.scalar_one_or_none()
    if not user or not user.hashed_password or not verify_password(req.password, user.hashed_password):
        raise HTTPException(status_code=401, detail="Invalid email or password")
    token = create_access_token(user.id, req.remember_me)
    return AuthResponse(access_token=token, user_id=user.id, name=user.name, language=user.language)


@router.post("/google", response_model=AuthResponse)
async def google_login(req: GoogleAuthRequest, db: AsyncSession = Depends(get_db)):
    """Verify Google ID token and create/login user."""
    from google.oauth2 import id_token
    from google.auth.transport import requests as grequests
    try:
        info = id_token.verify_oauth2_token(req.id_token, grequests.Request(), settings.GOOGLE_CLIENT_ID)
    except Exception:
        raise HTTPException(status_code=401, detail="Invalid Google token")

    google_id = info["sub"]
    email = info.get("email")
    name = info.get("name")

    result = await db.execute(select(User).where(User.google_id == google_id))
    user = result.scalar_one_or_none()
    if not user:
        user = User(google_id=google_id, email=email, name=name, auth_provider=AuthProvider.GOOGLE)
        db.add(user)
        await db.commit()
        await db.refresh(user)

    token = create_access_token(user.id, req.remember_me)
    return AuthResponse(access_token=token, user_id=user.id, name=user.name, language=user.language)


@router.put("/language")
async def update_language(
    language: str,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(__import__("utils.security", fromlist=["get_current_user"]).get_current_user),
):
    current_user.language = language
    await db.commit()
    return {"language": language}
