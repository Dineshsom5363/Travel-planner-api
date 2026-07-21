from fastapi import (
    APIRouter,
    Depends,
    HTTPException,
    status
)

from sqlalchemy.orm import Session

from app.database import get_db

from app.models.trip import Trip

from app.models.user import User

from app.schemas.trip import (
    TripCreate,
    TripUpdate,
    TripResponse
)


router = APIRouter(
    prefix="/trips",
    tags=["Trips"]
)


@router.post(
    "/",
    response_model=TripResponse,
    status_code=status.HTTP_201_CREATED
)
def create_trip(
    trip_data: TripCreate,
    db: Session = Depends(get_db)
):

    user = db.query(User).filter(
        User.id == trip_data.user_id
    ).first()

    if not user:

        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="User not found"
        )

    new_trip = Trip(
        user_id=trip_data.user_id,
        destination=trip_data.destination,
        start_date=trip_data.start_date,
        end_date=trip_data.end_date,
        budget=trip_data.budget,
        status=trip_data.status
    )

    db.add(new_trip)

    db.commit()

    db.refresh(new_trip)

    return new_trip


@router.get(
    "/",
    response_model=list[TripResponse]
)
def get_trips(
    db: Session = Depends(get_db)
):

    trips = db.query(Trip).all()

    return trips


@router.get(
    "/user/{user_id}",
    response_model=list[TripResponse]
)
def get_user_trips(
    user_id: int,
    db: Session = Depends(get_db)
):

    user = db.query(User).filter(
        User.id == user_id
    ).first()

    if not user:

        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="User not found"
        )

    trips = db.query(Trip).filter(
        Trip.user_id == user_id
    ).all()

    return trips


@router.get(
    "/{trip_id}",
    response_model=TripResponse
)
def get_trip(
    trip_id: int,
    db: Session = Depends(get_db)
):

    trip = db.query(Trip).filter(
        Trip.id == trip_id
    ).first()

    if not trip:

        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Trip not found"
        )

    return trip


@router.put(
    "/{trip_id}",
    response_model=TripResponse
)
def update_trip(
    trip_id: int,
    trip_data: TripUpdate,
    db: Session = Depends(get_db)
):

    trip = db.query(Trip).filter(
        Trip.id == trip_id
    ).first()

    if not trip:

        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Trip not found"
        )

    update_data = trip_data.model_dump(
        exclude_unset=True
    )

    for field, value in update_data.items():

        setattr(
            trip,
            field,
            value
        )

    if trip.end_date < trip.start_date:

        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="End date cannot be before start date"
        )

    db.commit()

    db.refresh(trip)

    return trip


@router.delete(
    "/{trip_id}",
    status_code=status.HTTP_204_NO_CONTENT
)
def delete_trip(
    trip_id: int,
    db: Session = Depends(get_db)
):

    trip = db.query(Trip).filter(
        Trip.id == trip_id
    ).first()

    if not trip:

        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Trip not found"
        )

    db.delete(trip)

    db.commit()

    return None