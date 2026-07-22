import {
  useState
} from "react";

import Sidebar from "./components/Sidebar";

import Dashboard from "./pages/Dashboard";

import Trips from "./pages/Trips";

import Expenses from "./pages/Expenses";

import Itinerary from "./pages/Itinerary";

import "./App.css";


function App() {

  const [
    activePage,
    setActivePage
  ] = useState("Dashboard");


  const renderPage = () => {

    switch (activePage) {

      case "Trips":
        return <Trips />;

      case "Expenses":
        return <Expenses />;

      case "Itinerary":
        return <Itinerary />;

      default:
        return <Dashboard />;

    }

  };


  return (

    <div className="app-layout">

      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
      />

      <section className="main-content">

        {renderPage()}

      </section>

    </div>

  );

}

export default App;
