import {
  useEffect,
  useState
} from "react";

import {
  getTrips,
  createTrip,
  updateTrip,
  deleteTrip
} from "../services/api";


function Trips() {

  const [trips, setTrips] = useState([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const [searchTerm, setSearchTerm] = useState("");

  const [showModal, setShowModal] = useState(false);

  const [editingTrip, setEditingTrip] = useState(null);


  const [formData, setFormData] = useState({

    user_id: 1,

    destination: "",

    start_date: "",

    end_date: "",

    budget: "",

    status: "Planned"

  });


  // =========================
  // GET ALL TRIPS
  // =========================

  const loadTrips = async () => {

    try {

      setLoading(true);

      const response = await getTrips();

      setTrips(response.data);

      setError("");

    } catch (error) {

      console.error(
        "Error loading trips:",
        error
      );

      setError(
        "Unable to load trips"
      );

    } finally {

      setLoading(false);

    }

  };


  useEffect(() => {

    loadTrips();

  }, []);


  // =========================
  // HANDLE INPUT CHANGE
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
  // OPEN CREATE MODAL
  // =========================

  const handleCreateClick = () => {

    setEditingTrip(null);

    setFormData({

      user_id: 1,

      destination: "",

      start_date: "",

      end_date: "",

      budget: "",

      status: "Planned"

    });

    setShowModal(true);

  };


  // =========================
  // OPEN EDIT MODAL
  // =========================

  const handleEditClick = (trip) => {

    setEditingTrip(trip);

    setFormData({

      user_id: trip.user_id,

      destination: trip.destination,

      start_date: trip.start_date,

      end_date: trip.end_date,

      budget: trip.budget,

      status: trip.status

    });

    setShowModal(true);

  };


  // =========================
  // SUBMIT FORM
  // =========================

  const handleSubmit = async (event) => {

    event.preventDefault();


    try {

      const payload = {

        user_id: Number(
          formData.user_id
        ),

        destination:
          formData.destination,

        start_date:
          formData.start_date,

        end_date:
          formData.end_date,

        budget: Number(
          formData.budget
        ),

        status:
          formData.status

      };


      if (editingTrip) {

        await updateTrip(

          editingTrip.id,

          {

            destination:
              payload.destination,

            start_date:
              payload.start_date,

            end_date:
              payload.end_date,

            budget:
              payload.budget,

            status:
              payload.status

          }

        );

      } else {

        await createTrip(
          payload
        );

      }


      setShowModal(false);

      setEditingTrip(null);

      await loadTrips();


    } catch (error) {

      console.error(
        "Error saving trip:",
        error
      );

      alert(
        "Unable to save trip"
      );

    }

  };


  // =========================
  // DELETE TRIP
  // =========================

  const handleDelete = async (tripId) => {

    const confirmed = window.confirm(
      "Are you sure you want to delete this trip?"
    );


    if (!confirmed) {

      return;

    }


    try {

      await deleteTrip(
        tripId
      );

      await loadTrips();

    } catch (error) {

      console.error(
        "Error deleting trip:",
        error
      );

      alert(
        "Unable to delete trip"
      );

    }

  };


  // =========================
  // SEARCH
  // =========================

  const filteredTrips = trips.filter(

    (trip) =>

      trip.destination
        .toLowerCase()
        .includes(
          searchTerm.toLowerCase()
        )

  );


  if (loading) {

    return (

      <div className="loading">

        Loading trips...

      </div>

    );

  }


  return (

    <div className="trips-page">


      {/* PAGE HEADER */}

      <div className="page-header">

        <div>

          <h1>
            Trips
          </h1>

          <p>
            Manage all your travel plans
          </p>

        </div>


        <button

          className="primary-button"

          onClick={
            handleCreateClick
          }

        >

          + Create Trip

        </button>

      </div>


      {/* ERROR */}

      {error && (

        <div className="error-message">

          {error}

        </div>

      )}


      {/* SEARCH */}

      <div className="trip-toolbar">

        <input

          type="text"

          placeholder="Search destination..."

          value={
            searchTerm
          }

          onChange={(event) =>
            setSearchTerm(
              event.target.value
            )
          }

          className="search-input"

        />

      </div>


      {/* TABLE */}

      <div className="table-card">

        <table>

          <thead>

            <tr>

              <th>
                Destination
              </th>

              <th>
                Start Date
              </th>

              <th>
                End Date
              </th>

              <th>
                Budget
              </th>

              <th>
                Status
              </th>

              <th>
                Actions
              </th>

            </tr>

          </thead>


          <tbody>

            {filteredTrips.length === 0 ? (

              <tr>

                <td
                  colSpan="6"
                  className="empty-state"
                >

                  No trips found

                </td>

              </tr>

            ) : (

              filteredTrips.map(
                (trip) => (

                  <tr
                    key={trip.id}
                  >

                    <td>

                      <strong>
                        {trip.destination}
                      </strong>

                    </td>


                    <td>
                      {trip.start_date}
                    </td>


                    <td>
                      {trip.end_date}
                    </td>


                    <td>
                      ₹{trip.budget}
                    </td>


                    <td>

                      <span
                        className="status-badge"
                      >

                        {trip.status}

                      </span>

                    </td>


                    <td>

                      <div
                        className="action-buttons"
                      >

                        <button

                          className="edit-button"

                          onClick={() =>
                            handleEditClick(
                              trip
                            )
                          }

                        >

                          Edit

                        </button>


                        <button

                          className="delete-button"

                          onClick={() =>
                            handleDelete(
                              trip.id
                            )
                          }

                        >

                          Delete

                        </button>

                      </div>

                    </td>

                  </tr>

                )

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

                {editingTrip
                  ? "Edit Trip"
                  : "Create New Trip"}

              </h2>


              <button

                className="close-button"

                onClick={() =>
                  setShowModal(false)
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


              {!editingTrip && (

                <div
                  className="form-group"
                >

                  <label>
                    User ID
                  </label>

                  <input

                    type="number"

                    name="user_id"

                    value={
                      formData.user_id
                    }

                    onChange={
                      handleChange
                    }

                    required

                  />

                </div>

              )}


              <div
                className="form-group"
              >

                <label>
                  Destination
                </label>

                <input

                  type="text"

                  name="destination"

                  placeholder="e.g. Goa"

                  value={
                    formData.destination
                  }

                  onChange={
                    handleChange
                  }

                  required

                />

              </div>


              <div
                className="form-row"
              >

                <div
                  className="form-group"
                >

                  <label>
                    Start Date
                  </label>

                  <input

                    type="date"

                    name="start_date"

                    value={
                      formData.start_date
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
                    End Date
                  </label>

                  <input

                    type="date"

                    name="end_date"

                    value={
                      formData.end_date
                    }

                    onChange={
                      handleChange
                    }

                    required

                  />

                </div>

              </div>


              <div
                className="form-group"
              >

                <label>
                  Budget
                </label>

                <input

                  type="number"

                  name="budget"

                  placeholder="50000"

                  value={
                    formData.budget
                  }

                  onChange={
                    handleChange
                  }

                  min="0"

                  required

                />

              </div>


              <div
                className="form-group"
              >

                <label>
                  Status
                </label>

                <select

                  name="status"

                  value={
                    formData.status
                  }

                  onChange={
                    handleChange
                  }

                >

                  <option value="Planned">
                    Planned
                  </option>

                  <option value="Ongoing">
                    Ongoing
                  </option>

                  <option value="Completed">
                    Completed
                  </option>

                </select>

              </div>


              <div
                className="modal-actions"
              >

                <button

                  type="button"

                  className="cancel-button"

                  onClick={() =>
                    setShowModal(false)
                  }

                >

                  Cancel

                </button>


                <button

                  type="submit"

                  className="primary-button"

                >

                  {editingTrip
                    ? "Update Trip"
                    : "Create Trip"}

                </button>

              </div>


            </form>

          </div>

        </div>

      )}

    </div>

  );

}


export default Trips;