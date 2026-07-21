from datetime import date

from pydantic import (
    BaseModel,
    ConfigDict,
    Field
)


class ItineraryBase(BaseModel):

    day_number: int = Field(
        gt=0
    )

    activity: str

    location: str | None = None

    activity_date: date


class ItineraryCreate(
    ItineraryBase
):

    trip_id: int


class ItineraryUpdate(
    BaseModel
):

    day_number: int | None = Field(
        default=None,
        gt=0
    )

    activity: str | None = None

    location: str | None = None

    activity_date: date | None = None


class ItineraryResponse(
    ItineraryBase
):

    id: int

    trip_id: int

    model_config = ConfigDict(
        from_attributes=True
    )