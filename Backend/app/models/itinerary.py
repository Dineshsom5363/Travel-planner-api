from sqlalchemy import (
    Column,
    Integer,
    String,
    Date,
    ForeignKey
)

from app.database import Base


class Itinerary(Base):

    __tablename__ = "itineraries"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    trip_id = Column(
        Integer,
        ForeignKey("trips.id"),
        nullable=False
    )

    day_number = Column(
        Integer,
        nullable=False
    )

    activity = Column(
        String,
        nullable=False
    )

    location = Column(
        String,
        nullable=True
    )

    activity_date = Column(
        Date,
        nullable=False
    )