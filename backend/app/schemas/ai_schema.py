from pydantic import BaseModel


class AIRequest(BaseModel):
    project_idea: str
    hackathon_id: int | None = None


class AIResponse(BaseModel):
    response: str