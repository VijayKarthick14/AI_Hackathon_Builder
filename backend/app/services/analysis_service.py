from sqlalchemy.orm import Session

from app.models.analysis import Analysis


def save_analysis(
    db: Session,
    hackathon_id,
    agent_name,
    prompt,
    output
):
    analysis = Analysis(
        hackathon_id=hackathon_id,
        agent_name=agent_name,
        prompt=prompt,
        output=output
    )

    db.add(analysis)
    db.commit()
    db.refresh(analysis)

    return analysis


def get_all_analysis(db: Session):
    return db.query(Analysis).all()


def get_analysis_by_id(
    db: Session,
    analysis_id: int
):
    return db.query(Analysis).filter(
        Analysis.id == analysis_id
    ).first()


def get_analysis_by_hackathon(
    db: Session,
    hackathon_id: int
):
    return db.query(Analysis).filter(
        Analysis.hackathon_id == hackathon_id
    ).all()


def delete_analysis(
    db: Session,
    analysis_id: int
):
    analysis = get_analysis_by_id(
        db,
        analysis_id
    )

    if analysis is None:
        return None

    db.delete(analysis)
    db.commit()

    return True