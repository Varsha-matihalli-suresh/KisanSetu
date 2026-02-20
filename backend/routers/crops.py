"""
routers/crops.py — AI Crop Diagnostics via Gemini Vision API
"""
from fastapi import APIRouter, UploadFile, File, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
import aiofiles, os, uuid, json

from db.session import get_db
from models.models import CropDiagnosis, User
from utils.security import get_current_user
from utils.blockchain import generate_blockchain_hash, generate_batch_id
from utils.config import settings
from services.gemini_service import diagnose_crop_image

router = APIRouter()

UPLOAD_DIR = "uploads/crops"
os.makedirs(UPLOAD_DIR, exist_ok=True)


@router.post("/diagnose")
async def diagnose_crop(
    file: UploadFile = File(...),
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    # Validate file type
    if not file.content_type.startswith("image/"):
        raise HTTPException(status_code=400, detail="Only image files are supported")
    if file.size and file.size > 10 * 1024 * 1024:
        raise HTTPException(status_code=400, detail="Image must be under 10MB")

    # Save uploaded image
    ext = file.filename.rsplit(".", 1)[-1] if "." in file.filename else "jpg"
    filename = f"{uuid.uuid4()}.{ext}"
    filepath = os.path.join(UPLOAD_DIR, filename)
    async with aiofiles.open(filepath, "wb") as f:
        await f.write(await file.read())

    # Call Gemini AI
    diagnosis = await diagnose_crop_image(filepath, current_user.language)

    # Generate blockchain certificate
    batch_id = generate_batch_id()
    blockchain_hash = generate_blockchain_hash({
        "batch_id": batch_id,
        "disease": diagnosis["disease"],
        "grade": diagnosis["grade"],
        "farmer_id": current_user.id,
    })

    # Save to DB
    record = CropDiagnosis(
        farmer_id=current_user.id,
        image_path=f"/uploads/crops/{filename}",
        disease=diagnosis["disease"],
        confidence=diagnosis["confidence"],
        severity=diagnosis["severity"],
        cure=diagnosis["cure"],
        cure_cost=diagnosis["cure_cost"],
        ai_grade=diagnosis["grade"],
        blockchain_hash=blockchain_hash,
        batch_id=batch_id,
        raw_ai_response=json.dumps(diagnosis),
    )
    db.add(record)
    await db.commit()
    await db.refresh(record)

    return {
        "id": record.id,
        "batch_id": batch_id,
        "image_url": record.image_path,
        "disease": diagnosis["disease"],
        "confidence": diagnosis["confidence"],
        "severity": diagnosis["severity"],
        "cure": diagnosis["cure"],
        "cure_cost": diagnosis["cure_cost"],
        "grade": diagnosis["grade"],
        "blockchain_hash": blockchain_hash,
    }


@router.get("/history")
async def get_diagnosis_history(
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    result = await db.execute(
        select(CropDiagnosis)
        .where(CropDiagnosis.farmer_id == current_user.id)
        .order_by(CropDiagnosis.created_at.desc())
        .limit(20)
    )
    records = result.scalars().all()
    return [
        {
            "id": r.id,
            "batch_id": r.batch_id,
            "disease": r.disease,
            "grade": r.ai_grade,
            "severity": r.severity,
            "created_at": r.created_at.isoformat(),
        }
        for r in records
    ]
