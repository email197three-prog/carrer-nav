# Career Navigator

## Overview
Career Navigator is a full-stack AI-powered career guidance platform built for India's NEP 2020 education system. It helps students discover career paths using psychometric assessment, ML predictions, and AI counseling.

**Stack:** React 18 + Vite + Django REST Framework + PostgreSQL (Replit DB) + Groq LLaMA AI

## Architecture

### Frontend (`/frontend`)
- React 18 + Vite, runs on port 5000
- Tailwind CSS for styling, Framer Motion for animations
- Zustand for state management, Axios for API calls
- Routes: `/` (home), `/assessment`, `/dashboard`, `/careers-india`, `/exams`, `/colleges`, `/scholarships`, `/chat`, `/roadmap`, `/profile`, `/login`, `/register`

### Backend (`/backend`)
- Django 4.2 + Django REST Framework, runs on port 8000
- JWT authentication (SimpleJWT)
- Apps: `accounts` (auth/users), `careers` (job data), `ml_engine` (ML predictions), `chatbot` (Groq AI)
- Django dev server proxied through Vite's `/api` path

### ML Engine (`/backend/ml_engine`)
- 105 career profiles × 43 psychometric features
- Random Forest model (trained on startup if not found)
- Model files stored in `/backend/ml_engine/models/`

## Environment Variables / Secrets
- `DATABASE_URL` — PostgreSQL (Replit built-in, auto-configured)
- `GROQ_API_KEY` — Required for AI chatbot (get free at console.groq.com)

## Development Setup

### Running Locally (Replit)
Two workflows run automatically:
1. **Backend API** — `cd backend && python manage.py runserver localhost:8000`
2. **Start application** — `cd frontend && npm run dev` (port 5000)

### First-time Setup
```bash
# Backend
cd backend
pip install -r requirements.txt
python manage.py migrate

# Frontend
cd frontend
npm install
```

### ML Model
The ML model is pre-trained and stored in `/backend/ml_engine/models/`. If models are missing, run:
```bash
cd backend && python /tmp/train_fast.py  # Fast (Random Forest)
# or for full ensemble (very slow):
# python -m ml_engine.ml_model
```

## Key Files
- `backend/career_navigator/settings.py` — Django settings (CORS, DB, JWT)
- `backend/ml_engine/ml_model.py` — ML model training and prediction
- `backend/ml_engine/career_data.py` — 105 career profiles data
- `frontend/vite.config.js` — Vite config with proxy to backend at :8000
- `frontend/src/App.jsx` — React router setup
- `frontend/src/store/authStore.js` — Zustand auth state

## Bug Fixes Applied (During Import)
1. Removed duplicate `physical_stamina` key from AssessmentPage defaults (was causing 43≠44 feature count error)
2. Fixed duplicate `BrowserRouter` — `main.jsx` wraps in BrowserRouter, `App.jsx` uses Routes only
3. Fixed `ScholarshipPage` import name to `ScholarshipsPage` in App.jsx
4. Updated CORS to `CORS_ALLOW_ALL_ORIGINS = True` for Replit proxy compatibility
5. Updated Vite config: `host: '0.0.0.0'`, `port: 5000`, `allowedHosts: true`
6. Updated Django `ALLOWED_HOSTS = ['*']` for Replit environment
