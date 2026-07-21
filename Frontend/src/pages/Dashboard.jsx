import {
  useEffect,
  useState
} from "react";

import {
  getAnalyticsSummary,
  getExpensesByCategory,
  getTrips
} from "../services/api";

import StatCard from "../components/StatCard";

import ExpenseChart from "../components/ExpenseChart";

import TripTable from "../components/TripTable";

function Dashboard() {

  const [summary, setSummary] = useState(null);

  const [categoryExpenses, setCategoryExpenses] = useState([]);

  const [trips, setTrips] = useState([]);

  const [loading, setLoading] = useState(true);


  useEffect(() => {

    async function loadDashboard() {

      try {

        const [
          summaryResponse,
          categoryResponse,
          tripsResponse
        ] = await Promise.all([

          getAnalyticsSummary(),

          getExpensesByCategory(),

          getTrips(),

        ]);

        setSummary(summaryResponse.data);
        setCategoryExpenses(categoryResponse.data);
        setTrips(tripsResponse.data);

      } catch (error) {

        console.error("Dashboard API Error:", error);
        setSummary({
          total_trips: 0,
          total_budget: 0,
          total_expenses: 0,
          remaining_budget: 0,
          average_trip_budget: 0,
        });
        setCategoryExpenses([]);
        setTrips([]);

      } finally {

        setLoading(false);

      }

    }

    loadDashboard();

  }, []);


  if (loading) {

    return (
      <div className="loading">
        Loading Dashboard...
      </div>
    );

  }


  return (

    <main className="dashboard">

      <div className="page-header">

        <div>

          <h1>
            Dashboard
          </h1>

          <p>
            Overview of your travel activities
          </p>

        </div>

        <button className="primary-button">
          + Create Trip
        </button>

      </div>


      <div className="stats-grid">

        <StatCard
          title="Total Trips"
          value={summary.total_trips}
          icon="🌍"
        />

        <StatCard
          title="Total Budget"
          value={`₹${summary.total_budget}`}
          icon="💰"
        />

        <StatCard
          title="Total Expenses"
          value={`₹${summary.total_expenses}`}
          icon="💳"
        />

        <StatCard
          title="Remaining Budget"
          value={`₹${summary.remaining_budget}`}
          icon="📊"
        />

      </div>


      <div className="dashboard-grid">

        <ExpenseChart
          data={categoryExpenses}
        />

      </div>


      <TripTable
        trips={trips}
      />

    </main>

  );
}

export default Dashboard;