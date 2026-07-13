from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database.database import get_db

from app.schemas.hackathon_schema import (
    HackathonCreate,
    HackathonResponse
)

from app.services.hackathon_service import (
    create_hackathon,
    get_all_hackathons,
    get_hackathon,
    update_hackathon,
    delete_hackathon
)

router = APIRouter(
    prefix="/hackathons",
    tags=["Hackathons"]
)


# Create Hackathon
@router.post("/", response_model=HackathonResponse)
def create(
    hackathon: HackathonCreate,
    db: Session = Depends(get_db)
):
    return create_hackathon(db, hackathon)


# Get All Hackathons
@router.get("/", response_model=list[HackathonResponse])
def get_all(
    db: Session = Depends(get_db)
):
    return get_all_hackathons(db)


# Get One Hackathon
@router.get("/{hackathon_id}", response_model=HackathonResponse)
def get_one(
    hackathon_id: int,
    db: Session = Depends(get_db)
):
    hackathon = get_hackathon(db, hackathon_id)

    if hackathon is None:
        raise HTTPException(
            status_code=404,
            detail="Hackathon not found"
        )

    return hackathon


# Update Hackathon
@router.put("/{hackathon_id}", response_model=HackathonResponse)
def update(
    hackathon_id: int,
    hackathon: HackathonCreate,
    db: Session = Depends(get_db)
):
    updated = update_hackathon(
        db,
        hackathon_id,
        hackathon
    )

    if updated is None:
        raise HTTPException(
            status_code=404,
            detail="Hackathon not found"
        )

    return updated


# Delete Hackathon
@router.delete("/{hackathon_id}")
def delete(
    hackathon_id: int,
    db: Session = Depends(get_db)
):
    deleted = delete_hackathon(
        db,
        hackathon_id
    )

    if deleted is None:
        raise HTTPException(
            status_code=404,
            detail="Hackathon not found"
        )

    return {
        "message": "Hackathon deleted successfully"
    }