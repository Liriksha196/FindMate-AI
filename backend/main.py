"""
FastAPI Application for FindMate AI.
Provides REST API endpoints, CORS middleware, and automatic Swagger documentation.
"""

from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from database.db import init_db
from routes.reports import router as reports_router


@asynccontextmanager
async def lifespan(app: FastAPI):
    """
    Lifespan event ensuring database connection and table initialization on startup.
    """
    init_db()
    yield


app = FastAPI(
    title="FindMate AI API",
    description="Backend REST API for FindMate AI — Intelligent Lost & Found Application.",
    version="1.0.0",
    docs_url="/docs",
    redoc_url="/redoc",
    lifespan=lifespan
)

# Configure CORS so that future React/Vite frontend can communicate with FastAPI
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "http://localhost:3000",
        "*"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/api/health", tags=["Health"])
def health_check():
    """
    Health check endpoint returning service status.
    """
    return {
        "status": "ok",
        "service": "FindMate AI API"
    }


# Include reports REST API routes
app.include_router(reports_router)


if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="127.0.0.1", port=8000, reload=True)
