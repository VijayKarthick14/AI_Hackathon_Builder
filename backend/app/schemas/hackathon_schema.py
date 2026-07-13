from pydantic import BaseModel


class HackathonCreate(BaseModel):

    name: str

    duration: str

    description: str

    problem_statement: str

    team_size: int


class HackathonResponse(BaseModel):

    id: int

    name: str

    duration: str

    description: str

    problem_statement: str

    team_size: int

    class Config:
        from_attributes = True