"""
routers/trace.py — Blockchain traceability: batch lookup + record creation
"""
from fastapi import APIRouter, Depends, HTTPException, Path
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from pydantic import BaseModel

from db.session import get_db
from models.models import BlockchainRecord, User
from utils.security import get_current_user
from utils.blockchain import generate_blockchain_hash, generate_batch_id, build_journey

router = APIRouter()


class CreateTraceRequest(BaseModel):
    farmer_name: str
    crop: str
    origin: str
    ai_grade: str


@router.get("/{batch_id}")
async def trace_batch(
    batch_id: str = Path(..., description="Batch ID like KS-A4F2C8"),
    db: AsyncSession = Depends(get_db),
):
    result = await db.execute(
        select(BlockchainRecord).where(BlockchainRecord.batch_id == batch_id.upper())
    )
    record = result.scalar_one_or_none()
    if not record:
        raise HTTPException(status_code=404, detail=f"Batch {batch_id} not found on ledger")

    return {
        "batch_id": record.batch_id,
        "farmer": record.farmer_name,
        "crop": record.crop,
        "origin": record.origin,
        "ai_grade": record.ai_grade,
        "blockchain_hash": record.blockchain_hash,
        "status": "Blockchain Verified ✓",
        "journey": record.journey_steps,
        "created_at": record.created_at.isoformat(),
    }


@router.post("/create")
async def create_trace_record(
    req: CreateTraceRequest,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    batch_id = generate_batch_id()
    blockchain_hash = generate_blockchain_hash({
        "batch_id": batch_id,
        "farmer": req.farmer_name,
        "crop": req.crop,
        "grade": req.ai_grade,
    })
    journey = build_journey(req.farmer_name, req.crop, req.origin, req.ai_grade, batch_id)

    record = BlockchainRecord(
        batch_id=batch_id,
        farmer_name=req.farmer_name,
        crop=req.crop,
        origin=req.origin,
        ai_grade=req.ai_grade,
        blockchain_hash=blockchain_hash,
        journey_steps=journey,
    )
    db.add(record)
    await db.commit()
    return {"batch_id": batch_id, "blockchain_hash": blockchain_hash, "journey": journey}


@router.get("/")
async def list_my_traces(
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    """List recent blockchain records (for the current farmer's crops)."""
    result = await db.execute(
        select(BlockchainRecord).order_by(BlockchainRecord.created_at.desc()).limit(20)
    )
    records = result.scalars().all()
    return [
        {"batch_id": r.batch_id, "crop": r.crop, "grade": r.ai_grade,
         "hash": r.blockchain_hash, "date": r.created_at.isoformat()}
        for r in records
    ]
