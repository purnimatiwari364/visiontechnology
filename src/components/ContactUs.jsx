import React from "react";
import "./ContactUs.css";

function ContactUs() {
  return (
    <section className="contact-section" id="contact" data-aos="fade-up">
      <div className="contact-wrapper">

        {/* LEFT INFO */}
        <div className="contact-info-box">
          <h2>Get In Touch</h2>
          <p>
            We are ready to help you with Tally solutions, automation, and business support.
            Feel free to contact us anytime.
          </p>

          <div className="contact-details">
            <div>
              <h4>📞 Phone</h4>
              <p>+91 9826060664</p>
            </div>

            <div>
              <h4>📧 Email</h4>
              <p>info@visiontechnology.com</p>
            </div>

            <div>
              <h4>📍 Address</h4>
              <p>India</p>
            </div>
          </div>
        </div>

        {/* FORM */}
        <div className="contact-form-box">
          <h2>Contact Us</h2>

          <form
            action="https://api.web3forms.com/submit"
            method="POST"
          >
            {/* ✅ Web3Forms Access Key */}
            <input
              type="hidden"
              name="access_key"
              value="YOUR_ACCESS_KEY_HERE"
            />

            {/* Optional redirect after submit */}
            <input
              type="hidden"
              name="redirect"
              value="https://web3forms.com/success"
            />

            <input type="text" name="name" placeholder="Your Name" required />

            <input type="email" name="email" placeholder="Your Email" required />
             <input
                                      type="tel"
                                   name="phone"
                              placeholder="Your Phone Number"
                                    required
  />

            <textarea name="message" placeholder="Your Message" required></textarea>

            <button type="submit">Send Message</button>
          </form>
        </div>

      </div>
    </section>
  );
}

export default ContactUs;