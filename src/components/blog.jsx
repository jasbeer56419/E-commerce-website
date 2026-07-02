import "./Blog.css";

import hero2 from "../assets/Hero.jpg2.webp";
import hero3 from "../assets/Hero.jpg3.webp";
import hero4 from "../assets/Hero.jpg4.webp";

function Blog() {
  const blogs = [
    {
      image: hero2,
      title: "Top Saree Trends For 2026 Weddings",
      date: "FASHION GUIDE",
      description:
        "Discover the most elegant saree trends dominating 2026 weddings. From handwoven Banarasi silks to contemporary embroidered drapes, these styles blend timeless tradition with modern luxury for every celebration.",
    },
    {
      image: hero3,
      title: "How To Style A Designer Lehenga",
      date: "STYLE TIPS",
      description:
        "A designer lehenga becomes truly stunning when paired with the right jewelry, makeup, and accessories. Learn expert styling tips to create a regal look that stands out at weddings, receptions, and festive occasions.",
    },
    {
      image: hero4,
      title: "Luxury Ethnic Wear Essentials",
      date: "LUXURY FASHION",
      description:
        "Build a refined ethnic wardrobe with premium sarees, elegant suits, and handcrafted ensembles. These timeless essentials offer sophistication, comfort, and versatility for every special event throughout the year.",
    },
  ];

  const duplicatedBlogs = [...blogs, ...blogs];

  return (
    <section className="blog-section">
      <p className="blog-subtitle">FASHION JOURNAL</p>

      <h2>Latest Stories & Style Guides</h2>

      <div className="blog-slider">
        <div className="blog-track">
          {duplicatedBlogs.map((blog, index) => (
            <div className="blog-card" key={index}>
              <img src={blog.image} alt={blog.title} />

              <div className="blog-content">
                <span>{blog.date}</span>

                <h3>{blog.title}</h3>

                <p className="blog-description">
                  {blog.description}
                </p>

                <button>READ ARTICLE</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Blog;