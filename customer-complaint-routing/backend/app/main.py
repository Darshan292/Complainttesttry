from fastapi import FastAPI
from app.routers.ticket_router import (
    router as ticket_router
)
from app.routers.analysis_router import router as analysis_router
from app.database.db import engine
from app.models.complaint import Base
from app.models.complaint import Complaint
from app.models.user import User
from app.routers.auth_router import router as auth_router
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(
    title="Customer Complaint Routing Engine",
    version="1.0.0"
)

Base.metadata.create_all(bind=engine)

app.add_middleware(
    CORSMiddleware,

    allow_origins=["*"],

    allow_credentials=True,

    allow_methods=["*"],

    allow_headers=["*"],
)

app.include_router(
    analysis_router,
    prefix="/api"
)

app.include_router(
    ticket_router,
    prefix="/api"
)

app.include_router(
    auth_router,
    prefix="/api"
)

@app.get("/")
def health():
    return {
        "status": "running"
    }