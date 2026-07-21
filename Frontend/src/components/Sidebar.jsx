import {
  LayoutDashboard,
  Map,
  Wallet,
  CalendarDays,
} from "lucide-react";

function Sidebar({ activePage, setActivePage }) {
  const menuItems = [
    {
      name: "Dashboard",
      icon: LayoutDashboard,
    },
    {
      name: "Trips",
      icon: Map,
    },
    {
      name: "Expenses",
      icon: Wallet,
    },
    {
      name: "Itinerary",
      icon: CalendarDays,
    },
  ];

  return (
    <aside className="sidebar">

      <div className="logo">
        ✈️ Travel Planner
      </div>

      <nav>

        {menuItems.map((item) => {

          const Icon = item.icon;

          return (
            <button
              key={item.name}
              className={
                activePage === item.name
                  ? "menu-item active"
                  : "menu-item"
              }
              onClick={() => setActivePage(item.name)}
            >

              <Icon size={20} />

              <span>
                {item.name}
              </span>

            </button>
          );

        })}

      </nav>

    </aside>
  );
}

export default Sidebar;