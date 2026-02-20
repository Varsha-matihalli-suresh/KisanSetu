"""
Simple routers for basic functionality without database dependencies
"""
from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import List, Optional
import json

# Simple data models
class HealthResponse(BaseModel):
    status: str
    service: str

class SensorData(BaseModel):
    soil_moisture: float
    nitrogen_level: float
    ndvi: float
    temperature: float
    humidity: float

class WeatherData(BaseModel):
    temperature: float
    humidity: float
    description: str
    forecast: List[dict]

class MarketListing(BaseModel):
    id: int
    crop_name: str
    category: str
    quantity_kg: float
    price_per_kg: float
    location: str
    state: str
    description: str

# Create router
router = APIRouter()

@router.get("/health", response_model=HealthResponse)
async def health():
    return {"status": "ok", "service": "KisanSetu API v1.0"}

@router.get("/dashboard/sensor-data")
async def get_sensor_data(lat: float = 15.46, lon: float = 75.01):
    # Mock sensor data
    return {
        "soil_moisture": 65.2,
        "nitrogen_level": 78.5,
        "ndvi": 0.72,
        "temperature": 28.5,
        "humidity": 68.0,
        "location": {"lat": lat, "lon": lon},
        "timestamp": "2025-02-20T15:30:00Z"
    }

@router.get("/dashboard/weather")
async def get_weather(lat: float = 15.46, lon: float = 75.01):
    # Mock weather data
    return {
        "current": {
            "temperature": 32.0,
            "humidity": 65.0,
            "description": "Partly cloudy",
            "wind_speed": 12.5
        },
        "forecast": [
            {"day": "Tomorrow", "temp_max": 34, "temp_min": 24, "description": "Sunny"},
            {"day": "Day 2", "temp_max": 33, "temp_min": 23, "description": "Partly cloudy"},
            {"day": "Day 3", "temp_max": 31, "temp_min": 22, "description": "Light rain"}
        ],
        "location": {"lat": lat, "lon": lon}
    }

@router.get("/marketplace/listings")
async def get_listings(category: Optional[str] = None, state: Optional[str] = None, limit: int = 20, offset: int = 0):
    # Mock marketplace listings
    listings = [
        {
            "id": 1,
            "crop_name": "Tomatoes",
            "category": "Vegetables",
            "quantity_kg": 500.0,
            "price_per_kg": 25.0,
            "location": "Dharwad",
            "state": "Karnataka",
            "description": "Fresh red tomatoes, organic",
            "farmer_name": "Ramesh Kumar",
            "posted_date": "2025-02-19"
        },
        {
            "id": 2,
            "crop_name": "Rice",
            "category": "Grains",
            "quantity_kg": 1000.0,
            "price_per_kg": 40.0,
            "location": "Belgaum",
            "state": "Karnataka",
            "description": "Premium Basmati rice",
            "farmer_name": "Suresh Patel",
            "posted_date": "2025-02-18"
        }
    ]
    
    # Apply filters if provided
    filtered_listings = listings
    if category:
        filtered_listings = [l for l in filtered_listings if l["category"].lower() == category.lower()]
    if state:
        filtered_listings = [l for l in filtered_listings if l["state"].lower() == state.lower()]
    
    return {
        "listings": filtered_listings[offset:offset+limit],
        "total": len(filtered_listings),
        "offset": offset,
        "limit": limit
    }

@router.post("/marketplace/cart")
async def add_to_cart(listing_id: int, quantity_kg: float = 1.0):
    # Mock add to cart
    return {
        "success": True,
        "message": f"Added {quantity_kg}kg of item {listing_id} to cart",
        "cart_id": "cart_12345"
    }

@router.get("/marketplace/cart")
async def get_cart():
    # Mock cart data
    return {
        "items": [
            {
                "id": 1,
                "listing_id": 1,
                "crop_name": "Tomatoes",
                "quantity_kg": 5.0,
                "price_per_kg": 25.0,
                "total_price": 125.0
            }
        ],
        "total_items": 1,
        "total_value": 125.0
    }

@router.post("/community/chat")
async def send_chat_message(message: str, session_id: Optional[str] = None, language: str = "English"):
    # Mock AI chat response
    responses = [
        "Based on your query, I recommend using organic neem oil for pest control.",
        "The best time to plant tomatoes in your region is during the monsoon season.",
        "Soil testing shows you need more nitrogen. Consider adding compost.",
        "Your crops appear healthy. Continue current irrigation schedule."
    ]
    
    return {
        "response": responses[hash(message) % len(responses)],
        "session_id": session_id or "session_12345",
        "timestamp": "2025-02-20T15:30:00Z"
    }

@router.get("/news/feed")
async def get_news_feed(language: str = "English", limit: int = 8):
    # Mock news feed
    return {
        "articles": [
            {
                "id": 1,
                "title": "Government Announces New Farm Subsidy",
                "summary": "New subsidy scheme for small farmers announced",
                "url": "#",
                "published_date": "2025-02-20",
                "category": "Policy"
            },
            {
                "id": 2,
                "title": "Monsoon Forecast: Above Normal Rainfall Expected",
                "summary": "IMD predicts good monsoon for agricultural regions",
                "url": "#",
                "published_date": "2025-02-19",
                "category": "Weather"
            }
        ][:limit],
        "total": 2
    }

@router.get("/news/mandi-prices")
async def get_mandi_prices(state: Optional[str] = None, crop: Optional[str] = None):
    # Mock mandi prices
    return {
        "prices": [
            {
                "crop": "Tomatoes",
                "mandi": "Dharwad",
                "state": "Karnataka",
                "price_per_kg": 25.5,
                "date": "2025-02-20",
                "trend": "up"
            },
            {
                "crop": "Rice",
                "mandi": "Belgaum",
                "state": "Karnataka", 
                "price_per_kg": 42.0,
                "date": "2025-02-20",
                "trend": "stable"
            }
        ],
        "updated_at": "2025-02-20T15:30:00Z"
    }
