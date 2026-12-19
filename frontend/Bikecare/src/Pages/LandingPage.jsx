import Navbar from "../Components/Navbar";
import "../Styles/LandingPage.css";

function LandingPage() {
  return (
    <>
      <Navbar />

      <main>
        <section className="hero container">
          <div className="hero-content">
            <span className="eyebrow">
              <span className="eyebrow-dot"></span>
              YOUR BIKE. OUR PRIORITY.
            </span>

            <h1>
              Keep your ride
              <br />
              <span>running better.</span>
            </h1>

            <p>
              Book motorcycle services, track repairs and manage your bike's
              maintenance — all in one place.
            </p>

            <div className="hero-actions">
              <a href="/register" className="primary-button">
                Book a service <span>↗</span>
              </a>

              <a href="#how-it-works" className="secondary-button">
                Discover how it works
              </a>
            </div>

            <div className="hero-note">
              <span>01</span>
              SIMPLE BOOKING. RELIABLE SERVICE.
            </div>
          </div>

          <div className="hero-visual">
            <div className="visual-label">BIKECARE / 001</div>

            <div className="visual-circle circle-one"></div>
            <div className="visual-circle circle-two"></div>

            <div className="visual-card">
              <span className="visual-tag">BUILT FOR YOUR RIDE</span>
              <div className="visual-letter">B.</div>
              <div className="visual-card-footer">
                <span>CARE BEYOND THE RIDE</span>
                <span>EST. 2026</span>
              </div>
            </div>

            <div className="visual-caption">
              <span>01 /</span> YOUR MOTORCYCLE, MAINTAINED.
            </div>
          </div>
        </section>

        <section className="intro-strip container" id="services">
          <span>01 — MOTORCYCLE CARE</span>
          <p>
            From routine maintenance to essential repairs, make every service
            easier with BikeCare.
          </p>
        </section>

        <section className="how-section container" id="how-it-works">
          <span className="eyebrow">HOW IT WORKS</span>
          <h2>Getting your bike serviced, made simple.</h2>

          <div className="steps">
            <article>
              <span>01</span>
              <h3>Register your bike</h3>
              <p>Add your motorcycle and keep its details in one place.</p>
            </article>

            <article>
              <span>02</span>
              <h3>Book a service</h3>
              <p>Choose the services you need and request an appointment.</p>
            </article>

            <article>
              <span>03</span>
              <h3>Track the progress</h3>
              <p>Follow your service status and review your service history.</p>
            </article>
          </div>
        </section>

        <footer className="footer" id="about">
          <div className="container footer-inner">
            <span className="footer-brand">BIKECARE.</span>
            <span>Care beyond the ride.</span>
            <span>© 2026 BikeCare</span>
          </div>
        </footer>
      </main>
    </>
  );
}

export default LandingPage;
