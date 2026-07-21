from fastapi import (
    APIRouter,
    Depends,
    HTTPException,
    status
)

from sqlalchemy.orm import Session

from app.database import get_db

from app.schemas.analytics import (
    AnalyticsSummaryResponse,
    CategoryExpenseResponse,
    TripAnalyticsResponse
)

from app.services.analytics_service import (
    get_summary,
    get_expenses_by_category,
    get_trip_analytics
)


router = APIRouter(
    prefix="/analytics",
    tags=["Analytics"]
)


@router.get(
    "/summary",
    response_model=AnalyticsSummaryResponse
)
def analytics_summary(
    db: Session = Depends(get_db)
):

    return get_summary(db)


@router.get(
    "/expenses-by-category",
    response_model=list[CategoryExpenseResponse]
)
def expenses_by_category(
    db: Session = Depends(get_db)
):

    return get_expenses_by_category(db)


@router.get(
    "/trip/{trip_id}",
    response_model=TripAnalyticsResponse
)
def trip_analytics(
    trip_id: int,
    db: Session = Depends(get_db)
):

    result = get_trip_analytics(
        trip_id,
        db
    )

    if not result:

        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Trip not found"
        )

    return result