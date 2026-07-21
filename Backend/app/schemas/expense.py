from datetime import date

from pydantic import (
    BaseModel,
    ConfigDict,
    Field
)


class ExpenseBase(BaseModel):

    category: str

    description: str | None = None

    amount: float = Field(
        gt=0
    )

    expense_date: date


class ExpenseCreate(ExpenseBase):

    trip_id: int


class ExpenseUpdate(BaseModel):

    category: str | None = None

    description: str | None = None

    amount: float | None = Field(
        default=None,
        gt=0
    )

    expense_date: date | None = None


class ExpenseResponse(ExpenseBase):

    id: int

    trip_id: int

    model_config = ConfigDict(
        from_attributes=True
    )