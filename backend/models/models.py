"""
models/models.py — All SQLAlchemy ORM models for KisanSetu
"""
from sqlalchemy import (
    Column, Integer, String, Float, Boolean,
    DateTime, ForeignKey, Text, JSON, Enum
)
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from db.session import Base
import enum


class AuthProvider(str, enum.Enum):
    PHONE = "phone"
    EMAIL = "email"
    GOOGLE = "google"


class User(Base):
    __tablename__ = "users"

    id            = Column(Integer, primary_key=True, index=True)
    phone         = Column(String(15), unique=True, nullable=True, index=True)
    email         = Column(String(255), unique=True, nullable=True, index=True)
    hashed_password = Column(String, nullable=True)
    google_id     = Column(String, unique=True, nullable=True)
    name          = Column(String(100), nullable=True)
    auth_provider = Column(Enum(AuthProvider), default=AuthProvider.PHONE)
    language      = Column(String(20), default="English")
    is_active     = Column(Boolean, default=True)
    created_at    = Column(DateTime(timezone=True), server_default=func.now())
    updated_at    = Column(DateTime(timezone=True), onupdate=func.now())

    listings      = relationship("Listing", back_populates="farmer")
    audits        = relationship("Audit", back_populates="farmer")
    diagnoses     = relationship("CropDiagnosis", back_populates="farmer")


class CropDiagnosis(Base):
    __tablename__ = "crop_diagnoses"

    id            = Column(Integer, primary_key=True, index=True)
    farmer_id     = Column(Integer, ForeignKey("users.id"), nullable=False)
    image_path    = Column(String, nullable=False)
    disease       = Column(String(200))
    confidence    = Column(Float)
    severity      = Column(String(50))
    cure          = Column(String(200))
    cure_cost     = Column(String(50))
    ai_grade      = Column(String(20))
    blockchain_hash = Column(String(100))
    batch_id      = Column(String(20), unique=True, index=True)
    raw_ai_response = Column(Text)
    created_at    = Column(DateTime(timezone=True), server_default=func.now())

    farmer        = relationship("User", back_populates="diagnoses")


class Listing(Base):
    __tablename__ = "listings"

    id            = Column(Integer, primary_key=True, index=True)
    farmer_id     = Column(Integer, ForeignKey("users.id"), nullable=False)
    crop_name     = Column(String(100), nullable=False)
    category      = Column(String(50))
    quantity_kg   = Column(Float, nullable=False)
    price_per_kg  = Column(Float, nullable=False)
    ai_grade      = Column(String(20))
    location      = Column(String(200))
    state         = Column(String(100))
    is_group_buy  = Column(Boolean, default=False)
    group_farmers = Column(Integer, default=1)
    description   = Column(Text)
    image_path    = Column(String)
    is_active     = Column(Boolean, default=True)
    created_at    = Column(DateTime(timezone=True), server_default=func.now())

    farmer        = relationship("User", back_populates="listings")
    cart_items    = relationship("CartItem", back_populates="listing")


class CartItem(Base):
    __tablename__ = "cart_items"

    id            = Column(Integer, primary_key=True)
    user_id       = Column(Integer, ForeignKey("users.id"), nullable=False)
    listing_id    = Column(Integer, ForeignKey("listings.id"), nullable=False)
    quantity_kg   = Column(Float, default=1.0)
    added_at      = Column(DateTime(timezone=True), server_default=func.now())

    listing       = relationship("Listing", back_populates="cart_items")


class BlockchainRecord(Base):
    __tablename__ = "blockchain_records"

    id            = Column(Integer, primary_key=True)
    batch_id      = Column(String(20), unique=True, index=True)
    farmer_name   = Column(String(100))
    crop          = Column(String(100))
    origin        = Column(String(200))
    ai_grade      = Column(String(20))
    blockchain_hash = Column(String(100), unique=True)
    journey_steps = Column(JSON)       # list of {step, location, timestamp, agent}
    created_at    = Column(DateTime(timezone=True), server_default=func.now())


class Audit(Base):
    __tablename__ = "audits"

    id            = Column(Integer, primary_key=True)
    farmer_id     = Column(Integer, ForeignKey("users.id"), nullable=False)
    farm_name     = Column(String(200))
    audit_type    = Column(String(100))   # AI Quality, Compliance, Organic
    status        = Column(String(20))    # Passed, Warning, Failed
    score         = Column(Integer)
    grade         = Column(String(5))
    crop          = Column(String(100))
    checklist     = Column(JSON)          # list of checklist strings
    blockchain_hash = Column(String(100))
    audited_at    = Column(DateTime(timezone=True), server_default=func.now())

    farmer        = relationship("User", back_populates="audits")


class CommunityMessage(Base):
    __tablename__ = "community_messages"

    id            = Column(Integer, primary_key=True)
    user_id       = Column(Integer, ForeignKey("users.id"), nullable=True)
    role          = Column(String(10))    # user / assistant
    content       = Column(Text)
    language      = Column(String(20), default="English")
    session_id    = Column(String(50), index=True)
    created_at    = Column(DateTime(timezone=True), server_default=func.now())


class MandiPrice(Base):
    __tablename__ = "mandi_prices"

    id            = Column(Integer, primary_key=True)
    crop          = Column(String(100))
    market        = Column(String(200))
    state         = Column(String(100))
    price_per_kg  = Column(Float)
    change_pct    = Column(Float)
    recorded_at   = Column(DateTime(timezone=True), server_default=func.now())
