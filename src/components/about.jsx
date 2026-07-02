import "./About.css";
import bridal2 from "../assets/categoryBridal2.webp";

function About() {
  return (
    <section className="about-section">
      <div className="about-overlay">

        <p className="about-subtitle">ABOUT VASTRAM</p>

        <h2>
          Crafting Timeless Elegance
          <br />
          For Every Celebration
        </h2>

        <p className="about-text">
          VASTRAM brings together heritage craftsmanship and modern luxury.
          From exquisite sarees to designer lehengas, every piece is curated
          to make your special moments unforgettable.
        </p>

        <div className="about-stats">
          <div>
            <h3>10K+</h3>
            <span>Happy Customers</span>
          </div>

          <div>
            <h3>500+</h3>
            <span>Exclusive Designs</span>
          </div>

          <div>
            <h3>50+</h3>
            <span>Cities Served</span>
          </div>
        </div>

        <button className="about-btn">
          Explore Collection
        </button>

      </div>

      <img src={bridal2} alt="About Vastram" />
    </section>
  );
}

export default About;