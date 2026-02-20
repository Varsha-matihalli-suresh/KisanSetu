"""
KisanSetu Backend — FastAPI Application Entry Point
"""
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
import os

# Comment out database dependencies for now
# from db.session import engine, Base
# from routers import auth, crops, dashboard, marketplace, trace, community, audit, news
from utils.config import settings
from routers_simple import router


# @asynccontextmanager
# async def lifespan(app: FastAPI):
#     # Startup: create all tables
#     async with engine.begin() as conn:
#         await conn.run_sync(Base.metadata.create_all)
#     yield
#     # Shutdown
#     await engine.dispose()


app = FastAPI(
    title="KisanSetu API",
    description="Backend API for KisanSetu — India's Agri-Tech Platform",
    version="1.0.0",
    # lifespan=lifespan,
)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.ALLOWED_ORIGINS.split(","),
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Routers - using simple mock routers
app.include_router(router, tags=["API"])

# Static files (uploaded crop images, audit PDFs)
os.makedirs("uploads", exist_ok=True)
app.mount("/uploads", StaticFiles(directory="uploads"), name="uploads")


@app.get("/health")
async def health():
    return {"status": "ok", "service": "KisanSetu API v1.0"}
