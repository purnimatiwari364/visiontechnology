import "./Testimonials.css";

function Testimonials() {
  const testimonials = [
    {
      name: "Rajesh Sharma",
      company: "SKM Industries",
      review:
        "Vision Technology provided excellent Tally support and helped streamline our accounting processes.",
    },
    {
      name: "Amit Jain",
      company: "Nakoda Enterprises",
      review:
        "Professional service and quick response. Their Tally customization solutions saved us a lot of time.",
    },
    {
      name: "Pooja Gupta",
      company: "Shivangi Group",
      review:
        "Reliable team with great technical expertise. Highly recommended for business software solutions.",
    },
  ];

  return (
    <section className="testimonials-section">
      <h2>What Our Clients Say</h2>
      <p>Trusted by businesses across multiple industries.</p>

      <div className="testimonials-slider">
  <div className="testimonials-track">

    {[...testimonials, ...testimonials].map((item, index) => (
      <div className="testimonial-card" key={index}>
        <div className="stars">★★★★★</div>

        <p className="review">
          "{item.review}"
        </p>

        <h4>{item.name}</h4>
        <span>{item.company}</span>
      </div>
    ))}

  </div>
</div>
    </section>
  );
}

export default Testimonials;