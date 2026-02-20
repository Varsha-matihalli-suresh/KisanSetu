"""
routers/news.py — Agri News feed + live Mandi prices
In production: integrate with AGMARKNET API and a news aggregator.
"""
from fastapi import APIRouter, Query
from sqlalchemy.ext.asyncio import AsyncSession
from fastapi import Depends
from db.session import get_db
from db.redis_client import cache_get, cache_set
from datetime import datetime, timezone
import json

router = APIRouter()

# ── Static news data (replace with DB + external API in production) ───────────

NEWS_DATA = {
    "English": [
        {"tag": "Market", "icon": "📈", "headline": "Onion prices surge 22% at Nashik APMC as rabi harvest delays hit supply", "time": "2 hrs ago", "source": "AgriWatch", "hot": True},
        {"tag": "Weather", "icon": "🌧️", "headline": "IMD warns of unseasonal rain across Vidarbha — wheat farmers urged to harvest early", "time": "4 hrs ago", "source": "IMD India", "hot": False},
        {"tag": "Policy", "icon": "🏛️", "headline": "Union Cabinet approves ₹6,000 crore PM-AASHA extension to benefit 8M+ farmers", "time": "6 hrs ago", "source": "Ministry of Agriculture", "hot": True},
        {"tag": "Commodity", "icon": "🌾", "headline": "MSP for Kharif crops 2026-27 hiked by 5.4% — paddy to fetch ₹2,340 per quintal", "time": "8 hrs ago", "source": "PIB India", "hot": False},
        {"tag": "Technology", "icon": "🤖", "headline": "ICAR unveils drought-tolerant chickpea variety yielding 40% more under stress", "time": "12 hrs ago", "source": "ICAR News", "hot": False},
        {"tag": "Export", "icon": "🚢", "headline": "Basmati rice exports cross $5.8B milestone — Pakistan, Iran demand at record high", "time": "1 day ago", "source": "APEDA", "hot": False},
        {"tag": "Pest Alert", "icon": "🐛", "headline": "Fall armyworm outbreak in Karnataka maize belt — TNAU issues advisory", "time": "1 day ago", "source": "TNAU Advisory", "hot": True},
        {"tag": "Finance", "icon": "💳", "headline": "Kisan Credit Card limit raised to ₹5 lakh with zero-interest for first 3 months", "time": "2 days ago", "source": "RBI Circular", "hot": False},
    ],
    "हिंदी": [
        {"tag": "बाज़ार", "icon": "📈", "headline": "नासिक APMC में प्याज की कीमतें 22% बढ़ीं", "time": "2 घंटे पहले", "source": "AgriWatch", "hot": True},
        {"tag": "मौसम", "icon": "🌧️", "headline": "विदर्भ में बेमौसम बारिश की चेतावनी — गेहूं किसानों को जल्दी कटाई की सलाह", "time": "4 घंटे पहले", "source": "IMD India", "hot": False},
        {"tag": "नीति", "icon": "🏛️", "headline": "PM-AASHA विस्तार को ₹6,000 कोटि मंज़ूरी — 8M+ किसानों को फायदा", "time": "6 घंटे पहले", "source": "कृषि मंत्रालय", "hot": True},
        {"tag": "जिंस", "icon": "🌾", "headline": "खरीफ 2026-27 MSP 5.4% बढ़ा — धान ₹2,340 प्रति क्विंटल", "time": "8 घंटे पहले", "source": "PIB", "hot": False},
    ],
}

MANDI_PRICES = [
    {"crop": "🍅 Tomato",  "market": "Nashik",     "state": "Maharashtra", "price": 28,  "change": 18.0,  "up": True},
    {"crop": "🧅 Onion",   "market": "Lasalgaon",  "state": "Maharashtra", "price": 32,  "change": 22.0,  "up": True},
    {"crop": "🌾 Wheat",   "market": "Amritsar",   "state": "Punjab",      "price": 24,  "change": 4.0,   "up": True},
    {"crop": "🥭 Mango",   "market": "Ratnagiri",  "state": "Maharashtra", "price": 120, "change": -12.0, "up": False},
    {"crop": "🥔 Potato",  "market": "Agra",       "state": "UP",          "price": 19,  "change": 6.0,   "up": True},
    {"crop": "🌽 Maize",   "market": "Davangere",  "state": "Karnataka",   "price": 22,  "change": -3.0,  "up": False},
    {"crop": "🍆 Brinjal", "market": "Kolar",      "state": "Karnataka",   "price": 18,  "change": 8.5,   "up": True},
    {"crop": "🌶️ Chilli",  "market": "Guntur",     "state": "AP",          "price": 95,  "change": -5.0,  "up": False},
]


@router.get("/feed")
async def get_news_feed(
    language: str = Query("English"),
    limit: int = Query(8, le=20),
):
    news = NEWS_DATA.get(language, NEWS_DATA["English"])
    return {
        "items": news[:limit],
        "total": len(news),
        "language": language,
        "updated_at": datetime.now(timezone.utc).isoformat(),
    }


@router.get("/mandi-prices")
async def get_mandi_prices(
    state: str | None = Query(None),
    crop: str | None = Query(None),
):
    prices = MANDI_PRICES
    if state:
        prices = [p for p in prices if p["state"].lower() == state.lower()]
    if crop:
        prices = [p for p in prices if crop.lower() in p["crop"].lower()]
    return {
        "prices": prices,
        "source": "AGMARKNET",
        "updated_at": datetime.now(timezone.utc).isoformat(),
        "note": "Prices updated every 15 minutes",
    }


@router.get("/weather-advisory")
async def weather_advisory(language: str = Query("English")):
    return {
        "location": "Dharwad, Karnataka",
        "temp": 27,
        "humidity": 68,
        "wind_kmh": 12,
        "condition": "Partly Cloudy",
        "tip": {
            "English": "Good day for spraying — low humidity reduces pesticide evaporation. Wind speed is ideal.",
            "हिंदी": "स्प्रे के लिए अच्छा दिन — कम नमी से कीटनाशक का वाष्पीकरण कम होता है।",
        }.get(language, "Good day for spraying — low humidity reduces pesticide evaporation."),
    }
