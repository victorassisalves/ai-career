# AI Career Concierge (ADK & CrewAI)

This project is a 2-year AI Agent Mastery Program concierge.
It features:
- **Backend**: FastAPI with Python. Using Google Agent Development Kit (ADK) for deterministic workflows and CrewAI for creative tasks.
- **Frontend**: React (Vite) with TailwindCSS.
- **Database**: SQLite (SQLAlchemy) for persistence.

## Setup

### Backend

1. Navigate to `backend/`.
2. Install dependencies: `pip install -r requirements.txt`.
3. Run server: `uvicorn main:app --reload`.

### Frontend

1. Navigate to `frontend/`.
2. Install dependencies: `npm install`.
3. Run dev server: `npm run dev`.

## Environment Variables

Create a `.env` file in `backend/` with:
```
GOOGLE_API_KEY=your_google_api_key
OPENAI_API_KEY=your_openai_api_key (for CrewAI if needed)
DATABASE_URL=sqlite:///./concierge.db
```
