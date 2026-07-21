from sqlalchemy import Column, Integer, String, Float, Date, ForeignKey

from app.database import Base


class Trip(Base):

    __tablename__ = "trips"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    user_id = Column(
        Integer,
        ForeignKey("users.id"),
        nullable=False
    )

    destination = Column(
        String,
        nullable=False
    )

    start_date = Column(
        Date,
        nullable=False
    )

    end_date = Column(
        Date,
        nullable=False
    )

    budget = Column(
        Float,
        nullable=False
    )

    status = Column(
        String,
        default="Planned"
    )