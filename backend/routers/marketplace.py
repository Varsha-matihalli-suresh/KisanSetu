"""
routers/marketplace.py — Agri Marketplace: listings, cart, group-buy
"""
from fastapi import APIRouter, Depends, Query, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, and_
from pydantic import BaseModel

from db.session import get_db
from models.models import Listing, CartItem, User
from utils.security import get_current_user

router = APIRouter()


# ── Schemas ───────────────────────────────────────────────────────────────────

class CreateListingRequest(BaseModel):
    crop_name: str
    category: str
    quantity_kg: float
    price_per_kg: float
    location: str
    state: str
    description: str | None = None
    is_group_buy: bool = False


class AddToCartRequest(BaseModel):
    listing_id: int
    quantity_kg: float = 1.0


# ── Routes ────────────────────────────────────────────────────────────────────

@router.get("/listings")
async def get_listings(
    category: str | None = Query(None),
    state: str | None = Query(None),
    group_buy: bool | None = Query(None),
    limit: int = Query(20, le=100),
    offset: int = 0,
    db: AsyncSession = Depends(get_db),
):
    q = select(Listing).where(Listing.is_active == True)
    if category:
        q = q.where(Listing.category == category)
    if state:
        q = q.where(Listing.state == state)
    if group_buy is not None:
        q = q.where(Listing.is_group_buy == group_buy)
    q = q.order_by(Listing.created_at.desc()).limit(limit).offset(offset)

    result = await db.execute(q)
    listings = result.scalars().all()
    return [_listing_dict(l) for l in listings]


@router.post("/listings")
async def create_listing(
    req: CreateListingRequest,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    listing = Listing(
        farmer_id=current_user.id,
        crop_name=req.crop_name,
        category=req.category,
        quantity_kg=req.quantity_kg,
        price_per_kg=req.price_per_kg,
        location=req.location,
        state=req.state,
        description=req.description,
        is_group_buy=req.is_group_buy,
        ai_grade="Grade B",  # default; set after AI analysis
    )
    db.add(listing)
    await db.commit()
    await db.refresh(listing)
    return _listing_dict(listing)


@router.delete("/listings/{listing_id}")
async def delete_listing(
    listing_id: int,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    result = await db.execute(select(Listing).where(
        and_(Listing.id == listing_id, Listing.farmer_id == current_user.id)
    ))
    listing = result.scalar_one_or_none()
    if not listing:
        raise HTTPException(status_code=404, detail="Listing not found")
    listing.is_active = False
    await db.commit()
    return {"message": "Listing removed"}


@router.get("/cart")
async def get_cart(
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    result = await db.execute(
        select(CartItem).where(CartItem.user_id == current_user.id)
    )
    items = result.scalars().all()
    cart = []
    for item in items:
        listing_r = await db.execute(select(Listing).where(Listing.id == item.listing_id))
        listing = listing_r.scalar_one_or_none()
        if listing:
            cart.append({
                "cart_item_id": item.id,
                "listing": _listing_dict(listing),
                "quantity_kg": item.quantity_kg,
                "subtotal": round(item.quantity_kg * listing.price_per_kg, 2),
            })
    return cart


@router.post("/cart")
async def add_to_cart(
    req: AddToCartRequest,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    # Check listing exists
    result = await db.execute(select(Listing).where(Listing.id == req.listing_id, Listing.is_active == True))
    if not result.scalar_one_or_none():
        raise HTTPException(status_code=404, detail="Listing not found")

    item = CartItem(user_id=current_user.id, listing_id=req.listing_id, quantity_kg=req.quantity_kg)
    db.add(item)
    await db.commit()
    return {"message": "Added to cart", "cart_item_id": item.id}


@router.delete("/cart/{item_id}")
async def remove_from_cart(
    item_id: int,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    result = await db.execute(select(CartItem).where(
        and_(CartItem.id == item_id, CartItem.user_id == current_user.id)
    ))
    item = result.scalar_one_or_none()
    if not item:
        raise HTTPException(status_code=404, detail="Cart item not found")
    await db.delete(item)
    await db.commit()
    return {"message": "Removed from cart"}


# ── Helper ────────────────────────────────────────────────────────────────────

def _listing_dict(l: Listing) -> dict:
    return {
        "id": l.id,
        "farmer_id": l.farmer_id,
        "crop_name": l.crop_name,
        "category": l.category,
        "quantity_kg": l.quantity_kg,
        "price_per_kg": l.price_per_kg,
        "ai_grade": l.ai_grade,
        "location": l.location,
        "state": l.state,
        "is_group_buy": l.is_group_buy,
        "group_farmers": l.group_farmers,
        "description": l.description,
        "image_path": l.image_path,
        "created_at": l.created_at.isoformat() if l.created_at else None,
    }
