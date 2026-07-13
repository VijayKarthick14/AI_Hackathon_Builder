from sqlalchemy.orm import Session

from app.utils.ollama_client import ask_llama
from app.services.analysis_service import save_analysis


def run_agent(
    db: Session,
    agent_name: str,
    prompt: str,
    hackathon_id=None
):

    response = ask_llama(prompt)

    save_analysis(
        db=db,
        hackathon_id=hackathon_id,
        agent_name=agent_name,
        prompt=prompt,
        output=response
    )

    return response