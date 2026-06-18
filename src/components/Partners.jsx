import "./Partners.css";

import tally from "../assets/tally.png";


function Partners() {
  return (
    <section className="partners-section" data-aos="fade-left">
      <h2>Our Technology Partners</h2>

      <p>
        We collaborate with leading technology providers
        to deliver trusted solutions for businesses.
      </p>

      <div className="partners-grid">
        <div className="partner-card">
          <img src={tally} alt="Tally" />
        </div>

       
      </div>
    </section>
  );
}

export default Partners;