function TripTable({ trips }) {

  return (

    <div className="table-card">

      <div className="table-header">

        <h3>
          Recent Trips
        </h3>

        <button>
          View All
        </button>

      </div>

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

          </tr>

        </thead>

        <tbody>

          {trips.map((trip) => (

            <tr key={trip.id}>

              <td>
                {trip.destination}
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

                <span className="status-badge">
                  {trip.status}
                </span>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>

  );
}

export default TripTable;