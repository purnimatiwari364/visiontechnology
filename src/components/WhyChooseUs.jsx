import {
  FaUserTie,
  FaHandshake,
  FaClock,
  FaAward,
} from "react-icons/fa";

import "./WhyChooseUs.css";

function WhyChooseUs() {
  const features = [
    {
      icon: <FaAward />,
      title: "Authorized Partner",
      description:
        "Trusted provider of Tally and Quick Heal solutions."
    },
    {
      icon: <FaUserTie />,
      title: "Expert Team",
      description:
        "Experienced professionals delivering quality services."
    },
    {
      icon: <FaClock />,
      title: "Fast Support",
      description:
        "Quick response and reliable technical assistance."
    },
    {
      icon: <FaHandshake />,
      title: "Customer Focused",
      description:
        "Dedicated to building long-term client relationships."
    },

  ];

  return (
    <section className="why-section"  data-aos="fade-left">
      <h2>Why Choose Us</h2>

      <div className="why-grid">
        {features.map((feature) => (
          <div className="why-card" key={feature.title}>
            <div className="why-icon">
              {feature.icon}
            </div>

            <h3>{feature.title}</h3>

            <p>{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default WhyChooseUs;