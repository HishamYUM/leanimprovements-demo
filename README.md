# AI Notes App

A production-grade, minimal "AI Notes" application showcasing clean architecture, Python-FastApi, Reactjs, Tailwindcss, React-Query, Clean Code.

## Features
- **Create & List Notes**: Clean dashboard to manage notes.
- **AI Summarization**: Generate summaries for notes (Mocked by default, extensible to OpenAI).
- **Search**: Client-side filtering of notes.
- **Clean Architecture**: Separation of concerns (API, Service, Repository).
- **Modern Stack**: FastAPI (Async), SQLAlchemy 2.0, React, TailwindCSS, React Query.

## Project Structure

```
/backend
  /app
    /api          # Routers
    /services     # Business Logic
    /repositories # Data Access
    /clients      # External Integrations (LLM)
    /models       # Database Models
    /schemas      # Pydantic DTOs
  /tests          # Pytest suite
  /alembic        # Migrations

/frontend
  /src
    /api          # Axios Client
    /hooks        # React Query Hooks
    /components   # UI Components
    /pages        # Views
```

## Quick Start (Local Development)

### Prerequisites
- Python 3.9+
- Node.js 24+
- Docker & Docker Compose (for PostgreSQL)

### 1. Start Database
Run the database service in the background:
```bash
docker-compose up -d
```

### 2. Setup Backend
```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate  # On Windows: .venv\Scripts\activate
pip install -r requirements.txt

# Run Migrations
alembic revision --autogenerate -m "Initial migration"
alembic upgrade head

# Start Server
uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload
```
API Documentation: `http://localhost:8000/docs`


### 3. Setup Frontend
Open a new terminal:
```bash
cd frontend
npm install
npm run dev
```
Access App: `http://localhost:3000` (or the port Vite assigns)

## Architecture & Design Decisions

### Clean Architecture
I chose a layered architecture to decouple business logic from framework details:
- **Routers** (`api/`) only handle HTTP request/response.
- **Services** (`services/`) contain the business logic (e.g., calling LLM, updating DB).
- **Repositories** (`repositories/`) abstract the database query logic.
- **Clients** (`clients/`) wrap external APIs. This allows swapping the LLM provider easily.

### Database
- **PostgreSQL**: Standard for scalable production apps.
- **SQLAlchemy 2.0 (Async)**: Modern, high-performance ORM.
- **Alembic**: For schema migrations.

### Frontend
- **React Query**: Handles server state caching and synchronization.
- **TailwindCSS**: For rapid, consistent styling.
- **Vite**: Fast build tool.

### AI Integration
The `LLMClient` is an abstract base class.
- **Default**: `MockLLMClient` (simulates latency and simple summarization).
- **Real**: `OpenAILLMClient` stub. Configure `OPENAI_API_KEY` in `backend/.env` to enable (requires implementation uncommenting).
