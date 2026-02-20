"""
routers/audit.py — Farm Audit Centre: create, list, filter audits with blockchain hash
"""
from fastapi import APIRouter, Depends, Query
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, func
from pydantic import BaseModel

from db.session import get_db
from models.models import Audit, User
from utils.security import get_current_user
from utils.blockchain import generate_blockchain_hash

router = APIRouter()


class CreateAuditRequest(BaseModel):
    farm_name: str
    audit_type: str         # AI Quality | Compliance | Organic Certification
    crop: str
    checklist: list[str]    # ["✅ Pesticide levels within limits", "⚠️ pH slightly high", ...]
    score: int              # 0-100


def _compute_grade(score: int) -> str:
    if score >= 90: return "A+"
    if score >= 80: return "A"
    if score >= 70: return "B"
    if score >= 60: return "C"
    return "D"


def _compute_status(score: int) -> str:
    if score >= 70: return "Passed"
    if score >= 50: return "Warning"
    return "Failed"


@router.get("/list")
async def list_audits(
    status: str | None = Query(None),
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    q = select(Audit).where(Audit.farmer_id == current_user.id)
    if status and status != "All":
        q = q.where(Audit.status == status)
    q = q.order_by(Audit.audited_at.desc())
    result = await db.execute(q)
    audits = result.scalars().all()
    return [_audit_dict(a) for a in audits]


@router.get("/summary")
async def audit_summary(
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    result = await db.execute(
        select(Audit.status, func.count(Audit.id))
        .where(Audit.farmer_id == current_user.id)
        .group_by(Audit.status)
    )
    rows = result.all()
    counts = {r[0]: r[1] for r in rows}
    total = sum(counts.values())
    return {
        "total": total,
        "passed": counts.get("Passed", 0),
        "warning": counts.get("Warning", 0),
        "failed": counts.get("Failed", 0),
    }


@router.post("/create")
async def create_audit(
    req: CreateAuditRequest,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    grade = _compute_grade(req.score)
    status = _compute_status(req.score)
    blockchain_hash = generate_blockchain_hash({
        "farm": req.farm_name,
        "type": req.audit_type,
        "crop": req.crop,
        "score": req.score,
        "farmer_id": current_user.id,
    })

    audit = Audit(
        farmer_id=current_user.id,
        farm_name=req.farm_name,
        audit_type=req.audit_type,
        status=status,
        score=req.score,
        grade=grade,
        crop=req.crop,
        checklist=req.checklist,
        blockchain_hash=blockchain_hash,
    )
    db.add(audit)
    await db.commit()
    await db.refresh(audit)
    return _audit_dict(audit)


def _audit_dict(a: Audit) -> dict:
    return {
        "id": a.id,
        "farm_name": a.farm_name,
        "audit_type": a.audit_type,
        "status": a.status,
        "score": a.score,
        "grade": a.grade,
        "crop": a.crop,
        "checklist": a.checklist,
        "blockchain_hash": a.blockchain_hash,
        "audited_at": a.audited_at.isoformat() if a.audited_at else None,
    }
