import Sidebar from "../Components/Dashboard/Sidebar";
import DashboardHeader from "../Components/Dashboard/DashboardHeader";
import "../Styles/CustomerDashboard.css";

function CustomerDashboard() {
  return (
    <div className="customer-dashboard">
      <Sidebar />

      <main className="dashboard-main">
        <DashboardHeader
          title="Welcome back, Prasun!"
          subtitle="Here's what's happening with your motorcycle."
        />

        <div className="dashboard-content">
          <section className="dashboard-welcome">
            <div>
              <span className="welcome-label">YOUR RIDING JOURNEY</span>
              <h2>Ready for your next ride?</h2>
              <p>
                Keep your motorcycle in great shape. Book your next service with
                BikeCare.
              </p>
            </div>

            <button className="book-service-button">+ Book a service</button>
          </section>

          <section className="dashboard-stats">
            <div className="stat-card">
              <span className="stat-label">REGISTERED BIKES</span>
              <h3>01</h3>
              <p>Your motorcycles</p>
            </div>

            <div className="stat-card">
              <span className="stat-label">UPCOMING SERVICES</span>
              <h3>01</h3>
              <p>Scheduled appointments</p>
            </div>

            <div className="stat-card">
              <span className="stat-label">COMPLETED SERVICES</span>
              <h3>08</h3>
              <p>Services completed</p>
            </div>
          </section>

          <section className="dashboard-lower">
            <div className="dashboard-panel bike-panel">
              <div className="panel-heading">
                <div>
                  <span className="panel-eyebrow">YOUR GARAGE</span>
                  <h3>My motorcycle</h3>
                </div>

                <button className="text-button">View all ↗</button>
              </div>

              <div className="bike-placeholder">
                <span>🏍</span>
              </div>

              <div className="bike-information">
                <div>
                  <h4>Yamaha MT-15</h4>
                  <p>2023 · 155cc</p>
                </div>

                <span className="bike-status">ACTIVE</span>
              </div>

              <div className="bike-mileage">
                <span>Current mileage</span>
                <strong>12,500 km</strong>
              </div>
            </div>

            <div className="dashboard-panel appointment-panel">
              <div className="panel-heading">
                <div>
                  <span className="panel-eyebrow">NEXT VISIT</span>
                  <h3>Upcoming appointment</h3>
                </div>

                <span className="appointment-status">Pending</span>
              </div>

              <div className="appointment-date">
                <div className="date-box">
                  <span>JAN</span>
                  <strong>12</strong>
                </div>

                <div>
                  <h4>General servicing</h4>
                  <p>Yamaha MT-15</p>
                </div>
              </div>

              <div className="appointment-details">
                <p>
                  <span>Preferred time</span>
                  <strong>10:00 AM</strong>
                </p>

                <p>
                  <span>Appointment ID</span>
                  <strong>#BC-001</strong>
                </p>
              </div>

              <button className="appointment-button">
                View appointment details ↗
              </button>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}

export default CustomerDashboard;
