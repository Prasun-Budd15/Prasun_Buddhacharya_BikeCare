import { useState } from "react";
import { Link } from "react-router-dom";
import FormInput from "../Components/FormInput";
import "../Styles/LoginPage.css";

function LoginPage() {
  // Store the email and password entered by the user
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Control password visibility
  const [showPassword, setShowPassword] = useState(false);

  // Handle form submission
  function handleSubmit(event) {
    event.preventDefault();

    console.log("Email:", email);
    console.log("Password:", password);
  }

  return (
    <div className="login-page">
      {/* Left side: Login form */}
      <section className="login-section">
        <Link to="/" className="login-brand">
          <span className="brand-icon">B</span>
          BIKECARE<span className="brand-dot">.</span>
        </Link>

        <div className="login-content">
          <span className="login-eyebrow">WELCOME BACK</span>

          <h1>Good to see you again.</h1>

          <p className="login-description">
            Sign in to manage your motorcycle services and keep your ride in
            great shape.
          </p>

          <form onSubmit={handleSubmit}>
            <FormInput
              label="Email address"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />

            <div className="password-heading">
              <label>Password</label>
              <Link to="/login" className="forgot-link">
                Forgot password?
              </Link>
            </div>

            <div className="password-input">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>

            <label className="remember-option">
              <input type="checkbox" />
              Remember me
            </label>

            <button type="submit" className="login-submit">
              Sign in <span>↗</span>
            </button>
          </form>

          <p className="register-prompt">
            New to BikeCare? <Link to="/register">Create an account</Link>
          </p>
        </div>

        <p className="login-copyright">
          © 2026 BikeCare. Care beyond the ride.
        </p>
      </section>

      {/* Right side: Visual panel */}
      <section className="login-visual">
        <div className="visual-top">
          <span>BIKECARE / YOUR RIDE, OUR CARE</span>
          <span>01 — 03</span>
        </div>

        <div className="visual-main">
          <span className="visual-tag">MADE FOR RIDERS</span>

          <h2>
            Every ride
            <br />
            deserves <span>better care.</span>
          </h2>

          <p>
            From routine maintenance to essential repairs, stay connected with
            your motorcycle's service journey.
          </p>
        </div>

        <div className="visual-bottom">
          <span>CARE BEYOND THE RIDE.</span>
          <span>BIKECARE ©</span>
        </div>
      </section>
    </div>
  );
}

export default LoginPage;
