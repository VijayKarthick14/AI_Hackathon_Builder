from sqlalchemy.orm import Session

from app.models.hackathon import Hackathon
from app.schemas.hackathon_schema import HackathonCreate


def create_hackathon(db: Session, hackathon: HackathonCreate):

    db_hackathon = Hackathon(
        name=hackathon.name,
        duration=hackathon.duration,
        description=hackathon.description,
        problem_statement=hackathon.problem_statement,
        team_size=hackathon.team_size
    )

    db.add(db_hackathon)
    db.commit()
    db.refresh(db_hackathon)

    return db_hackathon


def get_all_hackathons(db: Session):

    return db.query(Hackathon).all()


def get_hackathon(db: Session, hackathon_id: int):

    return db.query(Hackathon).filter(
        Hackathon.id == hackathon_id
    ).first()


def update_hackathon(
    db: Session,
    hackathon_id: int,
    hackathon: HackathonCreate
):

    db_hackathon = get_hackathon(
        db,
        hackathon_id
    )

    if db_hackathon is None:
        return None

    db_hackathon.name = hackathon.name
    db_hackathon.duration = hackathon.duration
    db_hackathon.description = hackathon.description
    db_hackathon.problem_statement = hackathon.problem_statement
    db_hackathon.team_size = hackathon.team_size

    db.commit()
    db.refresh(db_hackathon)

    return db_hackathon


def delete_hackathon(
    db: Session,
    hackathon_id: int
):

    db_hackathon = get_hackathon(
        db,
        hackathon_id
    )

    if db_hackathon is None:
        return None

    db.delete(db_hackathon)
    db.commit()

    return True