import { useState } from "react";
import { Link } from "react-router-dom";
import FormInput from "../Components/FormInput";
import "../Styles/RegisterPage.css";

function RegisterPage() {
  // Store the values entered by the customer
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // Store registration feedback
  const [error, setError] = useState("");

  // Handle registration form submission
  function handleSubmit(event) {
    event.preventDefault();

    if (password !== confirmPassword) {
      setError("Passwords do not match. Please try again.");
      return;
    }

    setError("");

    // Temporary demonstration until we connect Django
    console.log("Registration details:", {
      fullName,
      email,
      phone,
    });

    alert("Registration form validated! Backend connection comes next.");
  }

  return (
    <div className="register-page">
      {/* Left side: Registration form */}
      <section className="register-section">
        <Link to="/" className="register-brand">
          <span className="brand-icon">B</span>
          BIKECARE<span className="brand-dot">.</span>
        </Link>

        <div className="register-content">
          <span className="register-eyebrow">GET STARTED</span>

          <h1>Create your account.</h1>

          <p className="register-description">
            Join BikeCare and make motorcycle maintenance easier to manage.
          </p>

          <form onSubmit={handleSubmit}>
            <FormInput
              label="Full name"
              placeholder="Enter your full name"
              value={fullName}
              onChange={(event) => setFullName(event.target.value)}
              required
            />

            <FormInput
              label="Email address"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />

            <FormInput
              label="Phone number"
              type="tel"
              placeholder="Enter your phone number"
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
              required
            />

            <FormInput
              label="Password"
              type="password"
              placeholder="Create a password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />

            <FormInput
              label="Confirm password"
              type="password"
              placeholder="Enter your password again"
              value={confirmPassword}
              onChange={(event) => setConfirmPassword(event.target.value)}
              required
            />

            {error && <p className="register-error">{error}</p>}

            <button type="submit" className="register-submit">
              Create account <span>↗</span>
            </button>
          </form>

          <p className="login-prompt">
            Already have an account? <Link to="/login">Sign in</Link>
          </p>
        </div>

        <p className="register-copyright">
          © 2026 BikeCare. Care beyond the ride.
        </p>
      </section>

      {/* Right side: Visual panel */}
      <section className="register-visual">
        <div className="register-visual-top">
          <span>BIKECARE / YOUR RIDE, OUR CARE</span>
          <span>02 — 03</span>
        </div>

        <div className="register-visual-main">
          <span className="register-visual-tag">BUILT FOR EVERY RIDER</span>

          <h2>
            Your bike.
            <br />
            Your journey.
            <br />
            <span>Better care.</span>
          </h2>

          <p>
            Keep your motorcycle's service records, appointments and maintenance
            journey organised in one place.
          </p>
        </div>

        <div className="register-visual-bottom">
          <span>CARE BEYOND THE RIDE.</span>
          <span>BIKECARE ©</span>
        </div>
      </section>
    </div>
  );
}

export default RegisterPage;
