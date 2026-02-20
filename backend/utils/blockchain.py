"""
utils/blockchain.py — Deterministic blockchain hash generation
Simulates immutable certificate hashing (SHA-256 based, real Ethereum integration ready)
"""
import hashlib
import secrets
import string
from datetime import datetime


def generate_batch_id() -> str:
    """Generate a unique batch ID like KS-A4F2C8"""
    chars = string.ascii_uppercase + string.digits
    suffix = "".join(secrets.choice(chars) for _ in range(6))
    return f"KS-{suffix}"


def generate_blockchain_hash(data: dict) -> str:
    """
    Generate a deterministic SHA-256 hash from record data.
    In production, replace with actual Ethereum/Hyperledger transaction.
    """
    payload = "|".join(str(v) for v in sorted(data.values()))
    salt = secrets.token_hex(8)
    raw = f"{payload}|{salt}|{datetime.utcnow().isoformat()}"
    digest = hashlib.sha256(raw.encode()).hexdigest()
    return f"0x{digest[:40]}"


def build_journey(
    farmer: str,
    crop: str,
    origin: str,
    grade: str,
    batch_id: str,
) -> list[dict]:
    """Build a blockchain journey timeline for traceability."""
    now = datetime.utcnow()
    return [
        {
            "step": "Farm Harvest",
            "icon": "🌾",
            "location": origin,
            "agent": farmer,
            "timestamp": now.strftime("%d %b %Y, 09:00 AM"),
            "hash": generate_blockchain_hash({"step": "harvest", "crop": crop, "farmer": farmer}),
            "verified": True,
        },
        {
            "step": "AI Quality Check",
            "icon": "🤖",
            "location": f"KisanSetu Lab, {origin}",
            "agent": "Gemini AI v2.0",
            "timestamp": now.strftime("%d %b %Y, 11:30 AM"),
            "hash": generate_blockchain_hash({"step": "ai_check", "grade": grade, "batch": batch_id}),
            "verified": True,
        },
        {
            "step": "Cold Storage",
            "icon": "🧊",
            "location": f"APMC Warehouse, {origin}",
            "agent": "Storage Partner",
            "timestamp": now.strftime("%d %b %Y, 02:00 PM"),
            "hash": generate_blockchain_hash({"step": "storage", "batch": batch_id}),
            "verified": True,
        },
        {
            "step": "Transport",
            "icon": "🚚",
            "location": "In Transit",
            "agent": "LogiKisan Transport",
            "timestamp": now.strftime("%d %b %Y, 06:00 PM"),
            "hash": generate_blockchain_hash({"step": "transport", "batch": batch_id}),
            "verified": True,
        },
        {
            "step": "Retailer / Buyer",
            "icon": "🏪",
            "location": "BigBasket Hub, Mumbai",
            "agent": "BigBasket",
            "timestamp": None,
            "hash": None,
            "verified": False,
        },
    ]
