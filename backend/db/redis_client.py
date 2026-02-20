"""
db/redis_client.py — Redis connection for OTP storage and caching
"""
import redis.asyncio as aioredis
from utils.config import settings

_redis: aioredis.Redis | None = None


async def get_redis() -> aioredis.Redis:
    global _redis
    if _redis is None:
        _redis = aioredis.from_url(settings.REDIS_URL, decode_responses=True)
    return _redis


async def set_otp(key: str, otp: str, expire: int = 300):
    r = await get_redis()
    await r.setex(f"otp:{key}", expire, otp)


async def verify_otp(key: str, otp: str) -> bool:
    r = await get_redis()
    stored = await r.get(f"otp:{key}")
    if stored and stored == otp:
        await r.delete(f"otp:{key}")
        return True
    return False


async def cache_set(key: str, value: str, expire: int = 900):
    r = await get_redis()
    await r.setex(key, expire, value)


async def cache_get(key: str) -> str | None:
    r = await get_redis()
    return await r.get(key)
