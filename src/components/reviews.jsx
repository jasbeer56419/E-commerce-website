import "./Reviews.css";

import saree2 from "../assets/categorysaree2.webp";
import lehenga2 from "../assets/categoryLahenga2.webp";
import suit2 from "../assets/categorysuit2.webp";

function Reviews() {
  const reviews = [
    {
      image: saree2,
      name: "Priya Sharma",
      review:
        "Absolutely stunning quality. The saree looked even better in person.",
    },
    {
      image: lehenga2,
      name: "Neha Kapoor",
      review:
        "Perfect bridal collection. Delivery and packaging were premium.",
    },
    {
      image: suit2,
      name: "Ananya Verma",
      review:
        "Luxury fabrics and elegant designs. Highly recommended.",
    },
  ];

  const duplicatedReviews = [...reviews, ...reviews];

  return (
    <section className="reviews-section">
      <p className="review-subtitle">CUSTOMER LOVE</p>

      <h2>What Our Clients Say</h2>

      <div className="reviews-slider">
        <div className="reviews-track">
          {duplicatedReviews.map((item, index) => (
            <div className="review-card" key={index}>
              <img
                src={item.image}
                alt={item.name}
                className="review-image"
              />

              <div className="stars">★★★★★</div>

              <p className="review-text">
                "{item.review}"
              </p>

              <h4>{item.name}</h4>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Reviews;
