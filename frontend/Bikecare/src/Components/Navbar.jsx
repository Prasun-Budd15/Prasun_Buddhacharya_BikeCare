import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar container">
      <Link to="/" className="brand">
        <span className="brand-icon">B</span>
        <span>
          BIKECARE<span className="brand-dot">.</span>
        </span>
      </Link>

      <div className="nav-links">
        <Link to="#services">Services</Link>
        <Link to="#how-it-works">How it works</Link>
        <Link to="#about">About us</Link>
      </div>

      <div className="nav-actions">
        <Link to="/login" className="login-link">
          Log in
        </Link>
        <Link to="/register" className="nav-button">
          Get started <span>↗</span>
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
