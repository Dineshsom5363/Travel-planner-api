from pydantic import BaseModel


class AnalyticsSummaryResponse(BaseModel):

    total_trips: int

    total_budget: float

    total_expenses: float

    remaining_budget: float

    average_trip_budget: float


class CategoryExpenseResponse(BaseModel):

    category: str

    total_amount: float


class TripAnalyticsResponse(BaseModel):

    trip_id: int

    destination: str

    budget: float

    total_expenses: float

    remaining_budget: float

    expense_count: int