import "./Footer.css";

import {
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaYoutube,
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer" data-aos="fade-up">

      <div className="footer-content">

       
        <div className="footer-contact">
          <h3>Contact Us</h3>

          <p>
            <FaPhone /> +91 9826060664
          </p>

          <p>
            <FaEnvelope /> info@visiontechnology.in
          </p>

          <p>
            <FaMapMarkerAlt /> Indore, Madhya Pradesh
          </p>
        </div>

        <div className="footer-social">
          <h3>Follow Us</h3>

          <div className="social-icons">

            <a href="#" target="_blank" rel="noreferrer">
              <FaFacebook />
            </a>

            <a href="#" target="_blank" rel="noreferrer">
              <FaInstagram />
            </a>

            <a href="#" target="_blank" rel="noreferrer">
              <FaLinkedin />
            </a>

            <a href="#" target="_blank" rel="noreferrer">
              <FaYoutube />
            </a>

          </div>
        </div>

      </div>

      <div className="footer-bottom">
        © 2026 Vision Technology. All Rights Reserved.
      </div>

    </footer>
  );
}

export default Footer;