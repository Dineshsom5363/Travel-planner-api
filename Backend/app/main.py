from fastapi import FastAPI

from fastapi.middleware.cors import CORSMiddleware

from app.database import Base, engine

from app.models.user import User
from app.models.trip import Trip
from app.models.expense import Expense
from app.models.itinerary import Itinerary

from app.routers import users
from app.routers import trips
from app.routers import expenses
from app.routers import itinerary
from app.routers import analytics


Base.metadata.create_all(
    bind=engine
)


app = FastAPI(
    title="Travel Planner API",
    description="API for managing trips, expenses and itineraries",
    version="1.0.0"
)


app.add_middleware(
    CORSMiddleware,

    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "http://localhost:5174",
        "http://127.0.0.1:5174"
    ],

    allow_credentials=True,

    allow_methods=["*"],

    allow_headers=["*"],
)


app.include_router(users.router)

app.include_router(trips.router)

app.include_router(expenses.router)

app.include_router(itinerary.router)

app.include_router(analytics.router)


@app.get("/")
def home():

    return {
        "message": "Welcome to Travel Planner API"
    }