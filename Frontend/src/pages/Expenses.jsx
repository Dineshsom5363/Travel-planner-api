import {
  useEffect,
  useState
} from "react";

import {
  getExpenses,
  createExpense,
  updateExpense,
  deleteExpense,
  getTrips
} from "../services/api";


function Expenses() {

  const [expenses, setExpenses] = useState([]);

  const [trips, setTrips] = useState([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const [searchTerm, setSearchTerm] = useState("");

  const [categoryFilter, setCategoryFilter] =
    useState("All");

  const [tripFilter, setTripFilter] =
    useState("All");

  const [showModal, setShowModal] =
    useState(false);

  const [editingExpense, setEditingExpense] =
    useState(null);


  const [formData, setFormData] = useState({

    trip_id: "",

    category: "Food",

    description: "",

    amount: "",

    expense_date: ""

  });


  // =========================
  // LOAD DATA
  // =========================

  const loadData = async () => {

    try {

      setLoading(true);

      const [
        expensesResponse,
        tripsResponse
      ] = await Promise.all([

        getExpenses(),

        getTrips()

      ]);

      setExpenses(
        expensesResponse.data
      );

      setTrips(
        tripsResponse.data
      );

      setError("");

    } catch (error) {

      console.error(
        "Error loading expenses:",
        error
      );

      setError(
        "Unable to load expenses"
      );

    } finally {

      setLoading(false);

    }

  };


  useEffect(() => {

    loadData();

  }, []);


  // =========================
  // HANDLE INPUT
  // =========================

  const handleChange = (event) => {

    const {
      name,
      value
    } = event.target;


    setFormData({

      ...formData,

      [name]: value

    });

  };


  // =========================
  // CREATE EXPENSE
  // =========================

  const handleCreateClick = () => {

    setEditingExpense(null);

    setFormData({

      trip_id: trips.length > 0
        ? trips[0].id
        : "",

      category: "Food",

      description: "",

      amount: "",

      expense_date: ""

    });

    setShowModal(true);

  };


  // =========================
  // EDIT EXPENSE
  // =========================

  const handleEditClick = (
    expense
  ) => {

    setEditingExpense(
      expense
    );

    setFormData({

      trip_id: expense.trip_id,

      category: expense.category,

      description:
        expense.description || "",

      amount: expense.amount,

      expense_date:
        expense.expense_date

    });

    setShowModal(true);

  };


  // =========================
  // SUBMIT FORM
  // =========================

  const handleSubmit = async (
    event
  ) => {

    event.preventDefault();


    try {

      const payload = {

        trip_id: Number(
          formData.trip_id
        ),

        category:
          formData.category,

        description:
          formData.description,

        amount: Number(
          formData.amount
        ),

        expense_date:
          formData.expense_date

      };


      if (editingExpense) {

        await updateExpense(

          editingExpense.id,

          {

            category:
              payload.category,

            description:
              payload.description,

            amount:
              payload.amount,

            expense_date:
              payload.expense_date

          }

        );

      } else {

        await createExpense(
          payload
        );

      }


      setShowModal(false);

      setEditingExpense(null);

      await loadData();


    } catch (error) {

      console.error(
        "Error saving expense:",
        error
      );

      alert(
        "Unable to save expense"
      );

    }

  };


  // =========================
  // DELETE EXPENSE
  // =========================

  const handleDelete = async (
    expenseId
  ) => {

    const confirmed =
      window.confirm(
        "Are you sure you want to delete this expense?"
      );


    if (!confirmed) {

      return;

    }


    try {

      await deleteExpense(
        expenseId
      );

      await loadData();

    } catch (error) {

      console.error(
        "Error deleting expense:",
        error
      );

      alert(
        "Unable to delete expense"
      );

    }

  };


  // =========================
  // CATEGORY LIST
  // =========================

  const categories = [

    ...new Set(

      expenses.map(
        (expense) =>
          expense.category
      )

    )

  ];


  // =========================
  // FILTER EXPENSES
  // =========================

  const filteredExpenses =
    expenses.filter(

      (expense) => {

        const matchesSearch =

          expense.category
            .toLowerCase()
            .includes(
              searchTerm
                .toLowerCase()
            )

          ||

          (
            expense.description
            || ""
          )
            .toLowerCase()
            .includes(
              searchTerm
                .toLowerCase()
            );


        const matchesCategory =

          categoryFilter === "All"

          ||

          expense.category ===
            categoryFilter;


        const matchesTrip =

          tripFilter === "All"

          ||

          String(
            expense.trip_id
          ) === String(
            tripFilter
          );


        return (

          matchesSearch

          &&

          matchesCategory

          &&

          matchesTrip

        );

      }

    );


  // =========================
  // TOTAL EXPENSE
  // =========================

  const totalAmount =
    filteredExpenses.reduce(

      (
        total,
        expense
      ) =>

        total +
        Number(
          expense.amount
        ),

      0

    );


  if (loading) {

    return (

      <div className="loading">

        Loading expenses...

      </div>

    );

  }


  return (

    <div className="expenses-page">


      {/* PAGE HEADER */}

      <div className="page-header">

        <div>

          <h1>
            Expenses
          </h1>

          <p>
            Track and manage your travel expenses
          </p>

        </div>


        <button

          className="primary-button"

          onClick={
            handleCreateClick
          }

        >

          + Add Expense

        </button>

      </div>


      {/* ERROR */}

      {error && (

        <div
          className="error-message"
        >

          {error}

        </div>

      )}


      {/* SUMMARY */}

      <div
        className="expense-summary"
      >

        <div
          className="summary-card"
        >

          <span>
            Total Expenses
          </span>

          <strong>
            ₹{totalAmount.toFixed(2)}
          </strong>

        </div>


        <div
          className="summary-card"
        >

          <span>
            Number of Expenses
          </span>

          <strong>
            {filteredExpenses.length}
          </strong>

        </div>

      </div>


      {/* FILTERS */}

      <div
        className="expense-filters"
      >


        <input

          type="text"

          placeholder="Search expenses..."

          value={
            searchTerm
          }

          onChange={(
            event
          ) =>

            setSearchTerm(
              event.target.value
            )

          }

          className="search-input"

        />


        <select

          value={
            categoryFilter
          }

          onChange={(
            event
          ) =>

            setCategoryFilter(
              event.target.value
            )

          }

          className="filter-select"

        >

          <option value="All">

            All Categories

          </option>


          {categories.map(

            (category) => (

              <option

                key={category}

                value={category}

              >

                {category}

              </option>

            )

          )}

        </select>


        <select

          value={
            tripFilter
          }

          onChange={(
            event
          ) =>

            setTripFilter(
              event.target.value
            )

          }

          className="filter-select"

        >

          <option value="All">

            All Trips

          </option>


          {trips.map(

            (trip) => (

              <option

                key={trip.id}

                value={trip.id}

              >

                {trip.destination}

              </option>

            )

          )}

        </select>


      </div>


      {/* TABLE */}

      <div
        className="table-card"
      >

        <table>

          <thead>

            <tr>

              <th>
                Trip
              </th>

              <th>
                Category
              </th>

              <th>
                Description
              </th>

              <th>
                Amount
              </th>

              <th>
                Date
              </th>

              <th>
                Actions
              </th>

            </tr>

          </thead>


          <tbody>

            {filteredExpenses.length === 0 ? (

              <tr>

                <td

                  colSpan="6"

                  className="empty-state"

                >

                  No expenses found

                </td>

              </tr>

            ) : (

              filteredExpenses.map(

                (expense) => {

                  const trip =
                    trips.find(

                      (trip) =>

                        trip.id ===
                        expense.trip_id

                    );


                  return (

                    <tr

                      key={
                        expense.id
                      }

                    >

                      <td>

                        <strong>

                          {trip
                            ? trip.destination
                            : `Trip ${expense.trip_id}`}

                        </strong>

                      </td>


                      <td>

                        <span
                          className="category-badge"
                        >

                          {expense.category}

                        </span>

                      </td>


                      <td>

                        {expense.description
                          || "-"}

                      </td>


                      <td>

                        ₹{Number(
                          expense.amount
                        ).toFixed(2)}

                      </td>


                      <td>

                        {expense.expense_date}

                      </td>


                      <td>

                        <div
                          className="action-buttons"
                        >

                          <button

                            className="edit-button"

                            onClick={() =>

                              handleEditClick(
                                expense
                              )

                            }

                          >

                            Edit

                          </button>


                          <button

                            className="delete-button"

                            onClick={() =>

                              handleDelete(
                                expense.id
                              )

                            }

                          >

                            Delete

                          </button>

                        </div>

                      </td>

                    </tr>

                  );

                }

              )

            )}

          </tbody>

        </table>

      </div>


      {/* MODAL */}

      {showModal && (

        <div
          className="modal-overlay"
        >

          <div
            className="modal"
          >


            <div
              className="modal-header"
            >

              <h2>

                {editingExpense

                  ? "Edit Expense"

                  : "Add New Expense"}

              </h2>


              <button

                className="close-button"

                onClick={() =>

                  setShowModal(
                    false
                  )

                }

              >

                ×

              </button>

            </div>


            <form
              onSubmit={
                handleSubmit
              }
            >


              <div
                className="form-group"
              >

                <label>
                  Trip
                </label>


                <select

                  name="trip_id"

                  value={
                    formData.trip_id
                  }

                  onChange={
                    handleChange
                  }

                  required

                >

                  <option value="">

                    Select Trip

                  </option>


                  {trips.map(

                    (trip) => (

                      <option

                        key={
                          trip.id
                        }

                        value={
                          trip.id
                        }

                      >

                        {trip.destination}

                      </option>

                    )

                  )}

                </select>

              </div>


              <div
                className="form-group"
              >

                <label>
                  Category
                </label>


                <select

                  name="category"

                  value={
                    formData.category
                  }

                  onChange={
                    handleChange
                  }

                  required

                >

                  <option value="Food">
                    Food
                  </option>

                  <option value="Transport">
                    Transport
                  </option>

                  <option value="Accommodation">
                    Accommodation
                  </option>

                  <option value="Activities">
                    Activities
                  </option>

                  <option value="Shopping">
                    Shopping
                  </option>

                  <option value="Other">
                    Other
                  </option>

                </select>

              </div>


              <div
                className="form-group"
              >

                <label>
                  Description
                </label>


                <input

                  type="text"

                  name="description"

                  placeholder="e.g. Dinner at restaurant"

                  value={
                    formData.description
                  }

                  onChange={
                    handleChange
                  }

                />

              </div>


              <div
                className="form-group"
              >

                <label>
                  Amount
                </label>


                <input

                  type="number"

                  name="amount"

                  placeholder="1000"

                  min="0.01"

                  step="0.01"

                  value={
                    formData.amount
                  }

                  onChange={
                    handleChange
                  }

                  required

                />

              </div>


              <div
                className="form-group"
              >

                <label>
                  Expense Date
                </label>


                <input

                  type="date"

                  name="expense_date"

                  value={
                    formData.expense_date
                  }

                  onChange={
                    handleChange
                  }

                  required

                />

              </div>


              <div
                className="modal-actions"
              >

                <button

                  type="button"

                  className="cancel-button"

                  onClick={() =>

                    setShowModal(
                      false
                    )

                  }

                >

                  Cancel

                </button>


                <button

                  type="submit"

                  className="primary-button"

                >

                  {editingExpense

                    ? "Update Expense"

                    : "Add Expense"}

                </button>

              </div>

            </form>

          </div>

        </div>

      )}

    </div>

  );

}


export default Expenses;