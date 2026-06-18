import {
  FaCalculator,
  FaCogs,
  FaMobileAlt,
  FaShieldAlt,
  FaHeadset,
} from "react-icons/fa";

import "./Services.css";

function Services() {
  const services = [
    {
      icon: <FaCalculator />,
      title: "Tally Products",
      description:
        "Complete TallyPrime licensing, implementation, upgrades, and support."
    },
    {
      icon: <FaCogs />,
      title: "Tally Customization",
      description:
        "Customized reports, invoices, vouchers, and workflows for your business."
    },
    {
      icon: <FaMobileAlt />,
      title: "Tally on Mobile",
      description:
        "Access your Tally data securely anytime and anywhere."
    },
    {
      icon: <FaShieldAlt />,
      title: "Antivirus Solutions",
      description:
        "Authorized Quick Heal partner providing business security solutions."
    },
    {
      icon: <FaHeadset />,
      title: "Support & Consulting",
      description:
        "Professional support, implementation, and business consulting."
    }
  ];

  return (
    <section className="services-section" id="services"  data-aos="fade-right">
      <h2>Our Services</h2>

      <div className="services-grid">
        {services.map((service) => (
          <div className="service-card" key={service.title}>
            <div className="service-icon">
              {service.icon}
            </div>

            <h3>{service.title}</h3>

            <p>{service.description}</p>

           
          </div>
        ))}
      </div>
    </section>
  );
}

export default Services;