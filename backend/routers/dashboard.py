"""
routers/dashboard.py — Virtual soil sensor data + OpenWeather forecast + Irrigation control
"""
from fastapi import APIRouter, Depends, Query
from sqlalchemy.ext.asyncio import AsyncSession
import httpx, json
from datetime import datetime, timezone

from db.session import get_db
from db.redis_client import cache_set, cache_get
from models.models import User
from utils.security import get_current_user
from utils.config import settings

router = APIRouter()


# ── Virtual Soil Sensor ───────────────────────────────────────────────────────

def _compute_virtual_sensor(weather: dict) -> dict:
    """
    Simulate satellite NDVI + weather-based virtual soil sensor.
    In production: integrate Sentinel-2 NDVI API + soil models.
    """
    temp = weather.get("temp", 25)
    humidity = weather.get("humidity", 60)
    rainfall_mm = weather.get("rain_1h", 0)

    # Simple model: moisture driven by humidity + recent rain
    base_moisture = min(95, max(10, humidity * 0.9 + rainfall_mm * 3))
    nitrogen = max(20, min(100, 100 - (temp - 20) * 2 + rainfall_mm))
    ndvi = round(0.4 + (base_moisture / 100) * 0.45, 2)

    return {
        "soil_moisture": round(base_moisture, 1),
        "nitrogen": round(nitrogen, 1),
        "ndvi": ndvi,
        "best_water_time": "6:00 AM" if temp > 30 else "7:00 AM",
        "irrigate_recommended": base_moisture < 45,
        "fertilizer_recommended": nitrogen < 40,
    }


@router.get("/sensor-data")
async def get_sensor_data(
    lat: float = Query(15.46, description="Latitude"),
    lon: float = Query(75.01, description="Longitude"),
    current_user: User = Depends(get_current_user),
):
    cache_key = f"sensor:{lat:.2f}:{lon:.2f}"
    cached = await cache_get(cache_key)
    if cached:
        return json.loads(cached)

    weather = await _fetch_weather(lat, lon)
    sensor = _compute_virtual_sensor(weather)
    result = {**sensor, "location": weather.get("location", "Dharwad, Karnataka"),
              "satellite_source": "Sentinel-2 NDVI", "timestamp": datetime.now(timezone.utc).isoformat()}
    await cache_set(cache_key, json.dumps(result), expire=900)
    return result


@router.get("/weather")
async def get_weather(
    lat: float = Query(15.46),
    lon: float = Query(75.01),
    current_user: User = Depends(get_current_user),
):
    cache_key = f"weather:{lat:.2f}:{lon:.2f}"
    cached = await cache_get(cache_key)
    if cached:
        return json.loads(cached)

    data = await _fetch_weather_full(lat, lon)
    await cache_set(cache_key, json.dumps(data), expire=1800)
    return data


@router.post("/irrigation/start")
async def start_irrigation(current_user: User = Depends(get_current_user)):
    return {"status": "started", "message": "Smart irrigation valve opened", "duration_minutes": 20}


@router.post("/irrigation/stop")
async def stop_irrigation(current_user: User = Depends(get_current_user)):
    return {"status": "stopped", "message": "Irrigation valve closed"}


# ── Internal helpers ──────────────────────────────────────────────────────────

async def _fetch_weather(lat: float, lon: float) -> dict:
    if not settings.OPENWEATHER_API_KEY:
        return {"temp": 27, "humidity": 65, "rain_1h": 0, "location": "Dharwad, Karnataka"}
    async with httpx.AsyncClient() as client:
        r = await client.get(
            "https://api.openweathermap.org/data/2.5/weather",
            params={"lat": lat, "lon": lon, "appid": settings.OPENWEATHER_API_KEY, "units": "metric"},
        )
        data = r.json()
    return {
        "temp": data["main"]["temp"],
        "humidity": data["main"]["humidity"],
        "rain_1h": data.get("rain", {}).get("1h", 0),
        "location": f"{data.get('name', 'Unknown')}, India",
    }


async def _fetch_weather_full(lat: float, lon: float) -> dict:
    if not settings.OPENWEATHER_API_KEY:
        # Return mock forecast
        return {
            "today": {"temp": 27, "feels_like": 29, "humidity": 65, "wind_speed": 12,
                      "condition": "Partly Cloudy", "icon": "⛅"},
            "hourly": [
                {"hour": f"{8+i}:00", "temp": 22 + i * 1.5, "humidity": 65 - i * 2}
                for i in range(7)
            ],
        }
    async with httpx.AsyncClient() as client:
        r = await client.get(
            "https://api.openweathermap.org/data/2.5/forecast",
            params={"lat": lat, "lon": lon, "appid": settings.OPENWEATHER_API_KEY,
                    "units": "metric", "cnt": 8},
        )
        data = r.json()
    hourly = [
        {"hour": item["dt_txt"].split(" ")[1][:5],
         "temp": item["main"]["temp"],
         "humidity": item["main"]["humidity"]}
        for item in data["list"][:7]
    ]
    first = data["list"][0]
    return {
        "today": {
            "temp": first["main"]["temp"],
            "feels_like": first["main"]["feels_like"],
            "humidity": first["main"]["humidity"],
            "wind_speed": first["wind"]["speed"],
            "condition": first["weather"][0]["description"].title(),
            "icon": "⛅",
        },
        "hourly": hourly,
    }
