import { NavLink } from "react-router-dom";
import "./Sidebar.css";

function Sidebar() {
  const menuItems = [
    { name: "Overview", path: "/customer/dashboard", icon: "◫" },
    { name: "My Bikes", path: "/customer/bikes", icon: "🏍" },
    { name: "Appointments", path: "/customer/appointments", icon: "▦" },
    { name: "Service History", path: "/customer/history", icon: "↻" },
    { name: "Invoices", path: "/customer/invoices", icon: "▤" },
    { name: "Notifications", path: "/customer/notifications", icon: "♧" },
  ];

  return (
    <aside className="customer-sidebar">
      <div className="sidebar-brand">
        <span className="sidebar-brand-icon">B</span>
        <span>
          BIKECARE<span className="sidebar-brand-dot">.</span>
        </span>
      </div>

      <div className="sidebar-label">MENU</div>

      <nav className="sidebar-navigation">
        {menuItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            end={item.path === "/customer/dashboard"}
            className={({ isActive }) =>
              isActive ? "sidebar-link active" : "sidebar-link"
            }
          >
            <span className="sidebar-link-icon">{item.icon}</span>
            <span>{item.name}</span>
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-bottom">
        <div className="sidebar-profile">
          <div className="profile-avatar">PM</div>

          <div className="profile-details">
            <strong>Prasun Man</strong>
            <span>Customer</span>
          </div>

          <span className="profile-menu">•••</span>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
