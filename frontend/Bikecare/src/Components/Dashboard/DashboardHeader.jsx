import { Link } from "react-router-dom";
import "./DashboardHeader.css";

function DashboardHeader({ title, subtitle }) {
  return (
    <header className="dashboard-header">
      <div className="dashboard-header-text">
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>

      <div className="dashboard-header-actions">
        <Link
          to="/customer/notifications"
          className="header-notification"
          aria-label="Notifications"
        >
          ♧<span className="notification-dot"></span>
        </Link>

        <div className="header-divider"></div>

        <div className="header-user">
          <div className="header-avatar">PM</div>

          <div className="header-user-info">
            <strong>Prasun Man</strong>
            <span>Customer</span>
          </div>
        </div>
      </div>
    </header>
  );
}

export default DashboardHeader;
