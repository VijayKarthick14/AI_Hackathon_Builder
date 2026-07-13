from fastapi import FastAPI

from app.api.user import router as user_router
from app.database.database import engine
from app.database.base import Base
from app.api.hackathon import router as hackathon_router
from app.api.ai import router as ai_router
from app.api.analysis import router as analysis_router
# Import all models
import app.models
from app.api.architecture import router as architecture_router
from app.api.techstack import router as techstack_router
from app.api.evaluation import router as evaluation_router


# Create database tables
Base.metadata.create_all(bind=engine)


app = FastAPI(
    title="AI Hackathon Builder",
    version="1.0.0"
)

app.include_router(user_router)
app.include_router(hackathon_router)
app.include_router(ai_router)
app.include_router(analysis_router)
app.include_router(architecture_router)
app.include_router(techstack_router)
app.include_router(evaluation_router)
@app.get("/")
def home():
    return {
        "message": "Welcome to AI Hackathon Builder"
    }