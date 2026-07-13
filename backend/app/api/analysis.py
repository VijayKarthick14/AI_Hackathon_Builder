from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database.database import get_db

from app.schemas.analysis_schema import AnalysisResponse

from app.services.analysis_service import (
    get_all_analysis,
    get_analysis_by_id,
    get_analysis_by_hackathon,
    delete_analysis
)

router = APIRouter(
    prefix="/analysis",
    tags=["Analysis"]
)


@router.get(
    "/",
    response_model=list[AnalysisResponse]
)
def get_all(
    db: Session = Depends(get_db)
):
    return get_all_analysis(db)


@router.get(
    "/{analysis_id}",
    response_model=AnalysisResponse
)
def get_one(
    analysis_id: int,
    db: Session = Depends(get_db)
):
    analysis = get_analysis_by_id(
        db,
        analysis_id
    )

    if analysis is None:
        raise HTTPException(
            status_code=404,
            detail="Analysis not found"
        )

    return analysis


@router.get(
    "/hackathon/{hackathon_id}",
    response_model=list[AnalysisResponse]
)
def get_by_hackathon(
    hackathon_id: int,
    db: Session = Depends(get_db)
):
    return get_analysis_by_hackathon(
        db,
        hackathon_id
    )


@router.delete("/{analysis_id}")
def delete(
    analysis_id: int,
    db: Session = Depends(get_db)
):
    deleted = delete_analysis(
        db,
        analysis_id
    )

    if deleted is None:
        raise HTTPException(
            status_code=404,
            detail="Analysis not found"
        )

    return {
        "message": "Analysis deleted successfully"
    }