import "./About.css";
import aboutImage from "../assets/about.png";

function About() {
  return (
    <section className="about-section" id="about"  data-aos="fade-up">
      <div className="about-container">

        <div className="about-image">
          <img src={aboutImage} alt="About Vision Technology" />
        </div>

        <div className="about-content">
          <h2>About Vision Technology</h2>

          <p>
            Vision Technology is a trusted provider of
            Tally solutions, software services, IT consulting,
            and business technology support.
          </p>

          <ul className="about-list">
            <li>✓ Tally Solutions</li>
            <li>✓ Tally Customization</li>
            <li>✓ Mobile Access Solutions</li>
            <li>✓ Technical Support</li>
          </ul>
        </div>

      </div>
    </section>
  );
}

export default About;