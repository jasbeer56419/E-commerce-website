import "./Trending.css";

import saree2 from "../assets/categorysaree2.webp";
import lehenga2 from "../assets/categoryLahenga2.webp";
import suit2 from "../assets/categorysuit2.webp";
import bridal2 from "../assets/categoryBridal2.webp";

function Trending() {
  const products = [
    {
      image: saree2,
      name: "Royal Saree",
      price: "₹4,999",
      badge: "NEW",
    },
    {
      image: lehenga2,
      name: "Designer Lehenga",
      price: "₹9,999",
      badge: "HOT",
    },
    {
      image: suit2,
      name: "Luxury Suit",
      price: "₹3,499",
      badge: "TRENDING",
    },
    {
      image: bridal2,
      name: "Bridal Wear",
      price: "₹14,999",
      badge: "NEW",
    },
  ];

  return (
    <section className="trending-section">
      <h2>Trending Now</h2>

      <div className="slider-wrapper">
        <div className="trending-slider">
          {[...products, ...products].map((item, index) => (
            <div className="trending-card" key={index}>
              <span className="badge">{item.badge}</span>

              <img src={item.image} alt={item.name} />

              <div className="product-info">
                <h3>{item.name}</h3>
                <p>{item.price}</p>
                <button>SHOP NOW</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Trending;
