from fastapi import (
    APIRouter,
    Depends,
    HTTPException,
    status
)

from sqlalchemy.orm import Session

from app.database import get_db

from app.models.expense import Expense

from app.models.trip import Trip

from app.schemas.expense import (
    ExpenseCreate,
    ExpenseUpdate,
    ExpenseResponse
)


router = APIRouter(
    prefix="/expenses",
    tags=["Expenses"]
)


@router.post(
    "/",
    response_model=ExpenseResponse,
    status_code=status.HTTP_201_CREATED
)
def create_expense(
    expense_data: ExpenseCreate,
    db: Session = Depends(get_db)
):

    trip = db.query(
        Trip
    ).filter(
        Trip.id == expense_data.trip_id
    ).first()


    if not trip:

        raise HTTPException(
            status_code=404,
            detail="Trip not found"
        )


    new_expense = Expense(

        trip_id=expense_data.trip_id,

        category=expense_data.category,

        description=expense_data.description,

        amount=expense_data.amount,

        expense_date=expense_data.expense_date

    )


    db.add(
        new_expense
    )

    db.commit()

    db.refresh(
        new_expense
    )


    return new_expense


@router.get(
    "/",
    response_model=list[ExpenseResponse]
)
def get_expenses(
    db: Session = Depends(get_db)
):

    return db.query(
        Expense
    ).all()


@router.get(
    "/{expense_id}",
    response_model=ExpenseResponse
)
def get_expense(
    expense_id: int,
    db: Session = Depends(get_db)
):

    expense = db.query(
        Expense
    ).filter(
        Expense.id == expense_id
    ).first()


    if not expense:

        raise HTTPException(
            status_code=404,
            detail="Expense not found"
        )


    return expense


@router.put(
    "/{expense_id}",
    response_model=ExpenseResponse
)
def update_expense(
    expense_id: int,

    expense_data: ExpenseUpdate,

    db: Session = Depends(get_db)
):

    expense = db.query(
        Expense
    ).filter(
        Expense.id == expense_id
    ).first()


    if not expense:

        raise HTTPException(
            status_code=404,
            detail="Expense not found"
        )


    update_data = expense_data.model_dump(
        exclude_unset=True
    )


    for field, value in update_data.items():

        setattr(
            expense,
            field,
            value
        )


    db.commit()

    db.refresh(
        expense
    )


    return expense


@router.delete(
    "/{expense_id}",
    status_code=status.HTTP_204_NO_CONTENT
)
def delete_expense(
    expense_id: int,

    db: Session = Depends(get_db)
):

    expense = db.query(
        Expense
    ).filter(
        Expense.id == expense_id
    ).first()


    if not expense:

        raise HTTPException(
            status_code=404,
            detail="Expense not found"
        )


    db.delete(
        expense
    )

    db.commit()


    return None