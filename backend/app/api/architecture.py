from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.database import get_db

from app.schemas.ai_schema import (
    AIRequest,
    AIResponse
)

from app.services.ai_service import architecture_service

router = APIRouter(
    prefix="/architecture",
    tags=["Architecture Agent"]
)


@router.post(
    "/generate",
    response_model=AIResponse
)
def generate(
    request: AIRequest,
    db: Session = Depends(get_db)
):

    result = architecture_service(
        db=db,
        project_idea=request.project_idea,
        hackathon_id=request.hackathon_id
    )

    return AIResponse(
        response=result
    )