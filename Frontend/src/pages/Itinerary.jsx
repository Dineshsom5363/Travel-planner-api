import {
  useEffect,
  useState
} from "react";

import {
  getItineraries,
  createItinerary,
  updateItinerary,
  deleteItinerary,
  getTrips
} from "../services/api";


function Itinerary() {

  const [
    itineraries,
    setItineraries
  ] = useState([]);


  const [
    trips,
    setTrips
  ] = useState([]);


  const [
    loading,
    setLoading
  ] = useState(true);


  const [
    error,
    setError
  ] = useState("");


  const [
    searchTerm,
    setSearchTerm
  ] = useState("");


  const [
    tripFilter,
    setTripFilter
  ] = useState("All");


  const [
    showModal,
    setShowModal
  ] = useState(false);


  const [
    editingItinerary,
    setEditingItinerary
  ] = useState(null);


  const [
    formData,
    setFormData
  ] = useState({

    trip_id: "",

    day_number: "",

    activity: "",

    location: "",

    activity_date: ""

  });


  // =========================
  // LOAD DATA
  // =========================

  const loadData = async () => {

    try {

      setLoading(true);


      const [

        itineraryResponse,

        tripsResponse

      ] = await Promise.all([

        getItineraries(),

        getTrips()

      ]);


      setItineraries(

        itineraryResponse.data

      );


      setTrips(

        tripsResponse.data

      );


      setError("");


    } catch (error) {

      console.error(

        "Error loading itinerary:",

        error

      );


      setError(

        "Unable to load itinerary"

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

  const handleChange = (

    event

  ) => {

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
  // CREATE
  // =========================

  const handleCreateClick = () => {

    setEditingItinerary(null);


    setFormData({

      trip_id:

        trips.length > 0

          ? trips[0].id

          : "",

      day_number: "",

      activity: "",

      location: "",

      activity_date: ""

    });


    setShowModal(true);

  };


  // =========================
  // EDIT
  // =========================

  const handleEditClick = (

    itinerary

  ) => {

    setEditingItinerary(

      itinerary

    );


    setFormData({

      trip_id:

        itinerary.trip_id,

      day_number:

        itinerary.day_number,

      activity:

        itinerary.activity,

      location:

        itinerary.location || "",

      activity_date:

        itinerary.activity_date

    });


    setShowModal(true);

  };


  // =========================
  // SUBMIT
  // =========================

  const handleSubmit = async (

    event

  ) => {

    event.preventDefault();


    try {

      const payload = {

        trip_id:

          Number(

            formData.trip_id

          ),

        day_number:

          Number(

            formData.day_number

          ),

        activity:

          formData.activity,

        location:

          formData.location,

        activity_date:

          formData.activity_date

      };


      if (

        editingItinerary

      ) {

        await updateItinerary(

          editingItinerary.id,

          {

            day_number:

              payload.day_number,

            activity:

              payload.activity,

            location:

              payload.location,

            activity_date:

              payload.activity_date

          }

        );

      } else {

        await createItinerary(

          payload

        );

      }


      setShowModal(false);


      setEditingItinerary(

        null

      );


      await loadData();


    } catch (error) {

      console.error(

        "Error saving itinerary:",

        error

      );


      alert(

        "Unable to save itinerary"

      );

    }

  };


  // =========================
  // DELETE
  // =========================

  const handleDelete = async (

    itineraryId

  ) => {

    const confirmed =

      window.confirm(

        "Are you sure you want to delete this itinerary activity?"

      );


    if (!confirmed) {

      return;

    }


    try {

      await deleteItinerary(

        itineraryId

      );


      await loadData();


    } catch (error) {

      console.error(

        "Error deleting itinerary:",

        error

      );


      alert(

        "Unable to delete itinerary"

      );

    }

  };


  // =========================
  // FILTER
  // =========================

  const filteredItineraries =

    itineraries.filter(

      (itinerary) => {

        const searchValue =

          searchTerm

            .toLowerCase();


        const matchesSearch =

          itinerary.activity

            .toLowerCase()

            .includes(

              searchValue

            )

          ||

          (

            itinerary.location

            || ""

          )

            .toLowerCase()

            .includes(

              searchValue

            );


        const matchesTrip =

          tripFilter === "All"

          ||

          String(

            itinerary.trip_id

          ) === String(

            tripFilter

          );


        return (

          matchesSearch

          &&

          matchesTrip

        );

      }

    );


  // =========================
  // SORT BY DAY
  // =========================

  const sortedItineraries =

    [...filteredItineraries]

      .sort(

        (a, b) => {

          if (

            a.trip_id !==

            b.trip_id

          ) {

            return (

              a.trip_id -

              b.trip_id

            );

          }


          return (

            a.day_number -

            b.day_number

          );

        }

      );


  if (loading) {

    return (

      <div className="loading">

        Loading itinerary...

      </div>

    );

  }


  return (

    <div className="itinerary-page">


      {/* HEADER */}

      <div className="page-header">

        <div>

          <h1>

            Itinerary

          </h1>


          <p>

            Plan and manage your day-wise activities

          </p>

        </div>


        <button

          className="primary-button"

          onClick={

            handleCreateClick

          }

        >

          + Add Activity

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


      {/* FILTERS */}

      <div

        className="itinerary-filters"

      >

        <input

          type="text"

          placeholder="Search activity or location..."

          value={

            searchTerm

          }

          onChange={

            (event) =>

              setSearchTerm(

                event.target.value

              )

          }

          className="search-input"

        />


        <select

          value={

            tripFilter

          }

          onChange={

            (event) =>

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


      {/* ITINERARY TIMELINE */}

      <div

        className="itinerary-list"

      >

        {sortedItineraries.length === 0 ? (

          <div

            className="empty-itinerary"

          >

            No itinerary activities found

          </div>

        ) : (

          sortedItineraries.map(

            (itinerary) => {

              const trip =

                trips.find(

                  (trip) =>

                    trip.id ===

                    itinerary.trip_id

                );


              return (

                <div

                  className="itinerary-card"

                  key={

                    itinerary.id

                  }

                >

                  <div

                    className="day-number"

                  >

                    Day

                    <strong>

                      {itinerary.day_number}

                    </strong>

                  </div>


                  <div

                    className="itinerary-content"

                  >

                    <div

                      className="itinerary-top"

                    >

                      <div>

                        <h3>

                          {itinerary.activity}

                        </h3>


                        <span

                          className="trip-name"

                        >

                          {trip

                            ? trip.destination

                            : `Trip ${itinerary.trip_id}`}

                        </span>

                      </div>


                      <div

                        className="action-buttons"

                      >

                        <button

                          className="edit-button"

                          onClick={() =>

                            handleEditClick(

                              itinerary

                            )

                          }

                        >

                          Edit

                        </button>


                        <button

                          className="delete-button"

                          onClick={() =>

                            handleDelete(

                              itinerary.id

                            )

                          }

                        >

                          Delete

                        </button>

                      </div>

                    </div>


                    <div

                      className="itinerary-details"

                    >

                      <span>

                        📅

                        {" "}

                        {itinerary.activity_date}

                      </span>


                      {itinerary.location && (

                        <span>

                          📍

                          {" "}

                          {itinerary.location}

                        </span>

                      )}

                    </div>

                  </div>

                </div>

              );

            }

          )

        )}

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

                {editingItinerary

                  ? "Edit Activity"

                  : "Add New Activity"}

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

                  Day Number

                </label>


                <input

                  type="number"

                  name="day_number"

                  min="1"

                  value={

                    formData.day_number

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

                  Activity

                </label>


                <input

                  type="text"

                  name="activity"

                  placeholder="e.g. Visit Baga Beach"

                  value={

                    formData.activity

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

                  Location

                </label>


                <input

                  type="text"

                  name="location"

                  placeholder="e.g. Baga Beach"

                  value={

                    formData.location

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

                  Activity Date

                </label>


                <input

                  type="date"

                  name="activity_date"

                  value={

                    formData.activity_date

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

                  {editingItinerary

                    ? "Update Activity"

                    : "Add Activity"}

                </button>

              </div>

            </form>

          </div>

        </div>

      )}

    </div>

  );

}


export default Itinerary;