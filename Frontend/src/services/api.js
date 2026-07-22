import axios from "axios";

const API = axios.create({
  baseURL: "http://127.0.0.1:8000",
});


// ====================
// ANALYTICS APIs
// ====================

export const getAnalyticsSummary = () =>
  API.get("/analytics/summary");

export const getExpensesByCategory = () =>
  API.get(
    "/analytics/expenses-by-category"
  );


// ====================
// TRIP APIs
// ====================

export const getTrips = () =>
  API.get("/trips/");

export const getTripById = (
  tripId
) =>
  API.get(`/trips/${tripId}`);

export const createTrip = (
  tripData
) =>
  API.post(
    "/trips/",
    tripData
  );

export const updateTrip = (
  tripId,
  tripData
) =>
  API.put(
    `/trips/${tripId}`,
    tripData
  );

export const deleteTrip = (
  tripId
) =>
  API.delete(
    `/trips/${tripId}`
  );


// ====================
// EXPENSE APIs
// ====================

export const getExpenses = () =>
  API.get("/expenses/");

export const getExpenseById = (
  expenseId
) =>
  API.get(
    `/expenses/${expenseId}`
  );

export const createExpense = (
  expenseData
) =>
  API.post(
    "/expenses/",
    expenseData
  );

export const updateExpense = (
  expenseId,
  expenseData
) =>
  API.put(
    `/expenses/${expenseId}`,
    expenseData
  );

export const deleteExpense = (
  expenseId
) =>
  API.delete(
    `/expenses/${expenseId}`
  );


// ====================
// ITINERARY APIs
// ====================

export const getItineraries = () =>
  API.get("/itineraries/");

export const getItineraryById = (
  itineraryId
) =>
  API.get(
    `/itineraries/${itineraryId}`
  );

export const createItinerary = (
  itineraryData
) =>
  API.post(
    "/itineraries/",
    itineraryData
  );

export const updateItinerary = (
  itineraryId,
  itineraryData
) =>
  API.put(
    `/itineraries/${itineraryId}`,
    itineraryData
  );

export const deleteItinerary = (
  itineraryId
) =>
  API.delete(
    `/itineraries/${itineraryId}`
  );


export default API;

