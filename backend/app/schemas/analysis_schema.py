from datetime import datetime

from pydantic import BaseModel


class AnalysisCreate(BaseModel):
    hackathon_id: int | None = None
    agent_name: str
    prompt: str
    output: str


class AnalysisResponse(BaseModel):
    id: int
    hackathon_id: int | None
    agent_name: str
    prompt: str
    output: str
    created_at: datetime

    class Config:
        from_attributes = True