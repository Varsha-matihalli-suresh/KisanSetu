"""
routers/community.py — Farmer Community: AI chat powered by Gemini
"""
from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from pydantic import BaseModel
import uuid

from db.session import get_db
from models.models import CommunityMessage, User
from utils.security import get_optional_user
from services.gemini_service import community_chat

router = APIRouter()


class ChatRequest(BaseModel):
    message: str
    session_id: str | None = None
    language: str = "English"


@router.post("/chat")
async def chat(
    req: ChatRequest,
    db: AsyncSession = Depends(get_db),
    current_user: User | None = Depends(get_optional_user),
):
    session_id = req.session_id or str(uuid.uuid4())
    language = current_user.language if current_user else req.language

    # Load recent history for context
    result = await db.execute(
        select(CommunityMessage)
        .where(CommunityMessage.session_id == session_id)
        .order_by(CommunityMessage.created_at.asc())
        .limit(10)
    )
    history = [{"role": m.role, "content": m.content} for m in result.scalars().all()]

    # Get AI response
    response_text = await community_chat(req.message, history, language)

    # Save messages
    user_msg = CommunityMessage(
        user_id=current_user.id if current_user else None,
        role="user",
        content=req.message,
        language=language,
        session_id=session_id,
    )
    ai_msg = CommunityMessage(
        user_id=None,
        role="assistant",
        content=response_text,
        language=language,
        session_id=session_id,
    )
    db.add(user_msg)
    db.add(ai_msg)
    await db.commit()

    return {
        "session_id": session_id,
        "response": response_text,
        "language": language,
    }


@router.get("/history/{session_id}")
async def get_chat_history(
    session_id: str,
    db: AsyncSession = Depends(get_db),
):
    result = await db.execute(
        select(CommunityMessage)
        .where(CommunityMessage.session_id == session_id)
        .order_by(CommunityMessage.created_at.asc())
    )
    messages = result.scalars().all()
    return [{"role": m.role, "content": m.content, "timestamp": m.created_at.isoformat()} for m in messages]
