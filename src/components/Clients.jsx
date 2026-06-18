import "./Clients.css";

import skmlogo from "../assets/Clientslogo/skmlogo.jpg";
import shyamhonda from "../assets/Clientslogo/shyamhonda.png";
import shivangi from "../assets/Clientslogo/shivangi.jpg";
import nakoda from "../assets/Clientslogo/nakoda.jpg";
import madhuri from "../assets/Clientslogo/madhuri.jpg";

function Clients() {
  const clients = [
    skmlogo,
    shyamhonda,
    shivangi,
    nakoda,
    madhuri,
  ];

  return (
    <section className="clients-section" id="clients">
      <h2>Our Clients</h2>

      <p>Trusted by businesses across multiple industries.</p>

      <div className="slider">
        <div className="slide-track">

          {[...clients, ...clients].map((logo, index) => (
            <div className="slide" key={index}>
              <img src={logo} alt="Client Logo" />
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}

export default Clients;