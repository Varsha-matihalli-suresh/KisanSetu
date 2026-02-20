# 🌿 KisanSetu — India's Agri-Tech Platform

Full-stack application: React (Vite) frontend + FastAPI backend + PostgreSQL + Redis.

## Project Structure

```
kisansetu/
├── frontend/          # React + Vite app
│   ├── src/
│   │   ├── components/   # Shared UI components
│   │   ├── pages/        # Page-level components
│   │   ├── hooks/        # Custom React hooks
│   │   └── api/          # Axios API client modules
├── backend/           # FastAPI Python backend
│   ├── routers/          # Route handlers (auth, crops, market, etc.)
│   ├── services/         # Business logic
│   ├── models/           # SQLAlchemy ORM models
│   ├── db/               # DB connection & migrations
│   └── utils/            # Helpers (blockchain hash, JWT, etc.)
├── src/               # Shared config, types, constants
└── docker-compose.yml
```

## Quick Start

### Prerequisites
- Node.js 18+
- Python 3.11+
- PostgreSQL 15+
- Redis 7+

### 1. Backend Setup
```bash
cd backend
python -m venv venv
source venv/bin/activate        # Windows: venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env            # Fill in your API keys
alembic upgrade head            # Run DB migrations
uvicorn main:app --reload --port 8000
```

### 2. Frontend Setup
```bash
cd frontend
npm install
cp .env.example .env.local      # Set VITE_API_URL=http://localhost:8000
npm run dev                     # Runs on http://localhost:5173
```

### 3. Docker (Full Stack)
```bash
docker-compose up --build
```
Frontend → http://localhost:5173  
Backend API → http://localhost:8000  
API Docs → http://localhost:8000/docs  

## Environment Variables

### Backend `.env`
```
DATABASE_URL=postgresql://kisansetu:password@localhost/kisansetu_db
REDIS_URL=redis://localhost:6379
SECRET_KEY=your-super-secret-jwt-key
GEMINI_API_KEY=your-google-gemini-api-key
OPENWEATHER_API_KEY=your-openweather-api-key
TWILIO_ACCOUNT_SID=your-twilio-sid
TWILIO_AUTH_TOKEN=your-twilio-token
TWILIO_PHONE=+1234567890
GOOGLE_CLIENT_ID=your-google-oauth-client-id
GOOGLE_CLIENT_SECRET=your-google-oauth-secret
```

### Frontend `.env.local`
```
VITE_API_URL=http://localhost:8000
VITE_GOOGLE_CLIENT_ID=your-google-oauth-client-id
```

## API Endpoints Summary

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /auth/send-otp | Send OTP to mobile |
| POST | /auth/verify-otp | Verify OTP → JWT |
| POST | /auth/login | Email + password login |
| POST | /auth/google | Google OAuth login |
| POST | /crops/diagnose | Upload image → AI diagnosis |
| GET  | /dashboard/sensor-data | Virtual soil sensor data |
| GET  | /dashboard/weather | OpenWeather forecast |
| GET  | /marketplace/listings | Get crop listings |
| POST | /marketplace/listings | Create new listing |
| POST | /marketplace/cart | Add to cart |
| GET  | /trace/:batchId | Blockchain trace lookup |
| POST | /community/chat | AI community chat |
| GET  | /audit/list | Farm audit history |
| POST | /audit/create | Create new audit |
| GET  | /news/feed | Agri news feed |
| GET  | /news/mandi-prices | Live mandi prices |
