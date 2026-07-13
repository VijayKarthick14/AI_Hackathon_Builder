from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.database import get_db

from app.schemas.ai_schema import (
    AIRequest,
    AIResponse
)

from app.services.ai_engine import run_agent

from app.agents.requirement_agent import requirement_prompt
from app.agents.planning_agent import planning_prompt

router = APIRouter(
    prefix="/ai",
    tags=["AI"]
)


# ---------------- Requirement Agent ---------------- #

@router.post(
    "/requirements",
    response_model=AIResponse
)
def requirement_agent(
    request: AIRequest,
    db: Session = Depends(get_db)
):

    prompt = requirement_prompt(
        request.project_idea
    )

    result = run_agent(
        db=db,
        agent_name="Requirement Agent",
        prompt=prompt,
        hackathon_id=request.hackathon_id
    )

    return AIResponse(
        response=result
    )


# ---------------- Planning Agent ---------------- #

@router.post(
    "/planning",
    response_model=AIResponse
)
def planning_agent(
    request: AIRequest,
    db: Session = Depends(get_db)
):

    prompt = planning_prompt(
        request.project_idea
    )

    result = run_agent(
        db=db,
        agent_name="Planning Agent",
        prompt=prompt,
        hackathon_id=request.hackathon_id
    )

    return AIResponse(
        response=result
    )