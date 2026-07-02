import { useState, useEffect } from "react";
import "./Herosection.css";

import hero1 from "../assets/hero.jpg";
import hero2 from "../assets/Hero.jpg2.webp";
import hero3 from "../assets/Hero.jpg3.webp";
import hero4 from "../assets/Hero.jpg4.webp";

export default function HeroSection() {
  const images = [hero1, hero2, hero3, hero4];

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 4000);

    return () => clearInterval(timer);
  }, [images.length]);

  return (
    <section className="hero-section">
      <img
      key={current}
        src={images[current]}
        alt="Imperial Silk"
        className="hero-image"
      />

      <div className="hero-overlay">
        <div className="hero-content">
          <h1>
            The <br />
            Imperial <br />
            Silk
          </h1>

          <p>
            Hand-woven narratives from the looms of
            <br />
            Banaras.
          </p>

          <button>Explore The Couture</button>
        </div>
      </div>
    </section>
  );
}
