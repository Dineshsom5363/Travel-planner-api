from sqlalchemy.orm import Session
from sqlalchemy import func

from app.models.trip import Trip
from app.models.expense import Expense


def get_summary(
    db: Session
):

    total_trips = db.query(
        func.count(Trip.id)
    ).scalar() or 0

    total_budget = db.query(
        func.sum(Trip.budget)
    ).scalar() or 0

    total_expenses = db.query(
        func.sum(Expense.amount)
    ).scalar() or 0

    remaining_budget = (
        total_budget - total_expenses
    )

    average_trip_budget = db.query(
        func.avg(Trip.budget)
    ).scalar() or 0

    return {
        "total_trips": total_trips,
        "total_budget": total_budget,
        "total_expenses": total_expenses,
        "remaining_budget": remaining_budget,
        "average_trip_budget": average_trip_budget
    }


def get_expenses_by_category(
    db: Session
):

    results = db.query(
        Expense.category,
        func.sum(Expense.amount)
    ).group_by(
        Expense.category
    ).all()

    return [
        {
            "category": category,
            "total_amount": total_amount
        }

        for category, total_amount in results
    ]


def get_trip_analytics(
    trip_id: int,
    db: Session
):

    trip = db.query(
        Trip
    ).filter(
        Trip.id == trip_id
    ).first()

    if not trip:

        return None

    total_expenses = db.query(
        func.sum(Expense.amount)
    ).filter(
        Expense.trip_id == trip_id
    ).scalar() or 0

    expense_count = db.query(
        func.count(Expense.id)
    ).filter(
        Expense.trip_id == trip_id
    ).scalar() or 0

    remaining_budget = (
        trip.budget - total_expenses
    )

    return {
        "trip_id": trip.id,
        "destination": trip.destination,
        "budget": trip.budget,
        "total_expenses": total_expenses,
        "remaining_budget": remaining_budget,
        "expense_count": expense_count
    }