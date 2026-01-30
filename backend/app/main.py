from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.core.config import settings
from app.api.v1.endpoints import notes
from contextlib import asynccontextmanager
from app.db.session import engine, Base

# Create tables on startup (for demo simplicity, instead of running alembic manually)
# ideally we use alembic but for a "runnable < 10 mins" demo, this helps.
# However, user asked for alembic. So I will just create the tables if they don't exist?
# Actually, sticking to the requirement: "Migrations: Alembic".
# I will NOT create tables here automatically. I will provide a script or command in README.
# But for development convenience I might leave a comment.

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup
    async with engine.begin() as conn:
        # We can optionally create all tables if they don't exist for dev
        # await conn.run_sync(Base.metadata.create_all)
        pass
    yield
    # Shutdown
    await engine.dispose()

app = FastAPI(
    title=settings.PROJECT_NAME,
    openapi_url=f"{settings.API_V1_STR}/openapi.json",
    lifespan=lifespan
)

# Set all CORS enabled origins
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # In production, this should be specific domains
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(notes.router, prefix=f"{settings.API_V1_STR}/notes", tags=["notes"])

@app.get("/health")
def health_check():
    return {"status": "ok"}
