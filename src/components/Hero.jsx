import "./Hero.css";

function Hero() {
  return (
    <section className="hero-section">

      <div className="hero-overlay">

        <div className="hero-content">

          <div className="partner-badge">
            ✓ Official TallyPrime Partner
          </div>

          <h1>
            Empowering Businesses with<br/>
            <span> Smart Tally Solutions</span>
          </h1>

          <p>
            Vision Technology is a trusted TallyPrime partner helping
            businesses automate accounting, inventory, GST compliance,
            reporting, and business operations. We provide Tally sales,
            implementation, customization, training, cloud access, and
            dedicated support to help organizations improve productivity
            and make smarter business decisions.
          </p>

          <div className="hero-buttons">

            <a href="#contact" className="btn-primary">
              Get Free Consultation
            </a>

            <a href="#services" className="btn-secondary">
              Explore Services
            </a>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Hero;