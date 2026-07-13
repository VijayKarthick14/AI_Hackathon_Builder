from sqlalchemy.orm import Session

from app.agents.architecture_agent import architecture_prompt
from app.services.ai_engine import run_agent
from app.agents.techstack_agent import techstack_prompt
from app.agents.evaluation_agent import evaluation_prompt


def architecture_service(
    db: Session,
    project_idea: str,
    hackathon_id=None
):
    prompt = architecture_prompt(project_idea)

    return run_agent(
        db=db,
        agent_name="Architecture Agent",
        prompt=prompt,
        hackathon_id=hackathon_id
    )

def techstack_service(
    db: Session,
    project_idea: str,
    hackathon_id=None
):

    prompt = techstack_prompt(project_idea)

    return run_agent(
        db=db,
        agent_name="Tech Stack Agent",
        prompt=prompt,
        hackathon_id=hackathon_id
    )
def evaluation_service(
    db: Session,
    project_idea: str,
    hackathon_id=None
):

    prompt = evaluation_prompt(project_idea)

    return run_agent(
        db=db,
        agent_name="Evaluation Agent",
        prompt=prompt,
        hackathon_id=hackathon_id
    )