from datetime import date

from pydantic import BaseModel, ConfigDict, Field, model_validator


class TripBase(BaseModel):
    destination: str
    start_date: date
    end_date: date
    budget: float = Field(ge=0)
    status: str = "Planned"

    @model_validator(mode="after")
    def validate_dates(self):
        if self.end_date < self.start_date:
            raise ValueError("End date cannot be before start date")
        return self


class TripCreate(TripBase):
    user_id: int


class TripUpdate(BaseModel):
    destination: str | None = None
    start_date: date | None = None
    end_date: date | None = None
    budget: float | None = Field(default=None, ge=0)
    status: str | None = None


class TripResponse(TripBase):
    id: int
    user_id: int

    model_config = ConfigDict(from_attributes=True)
