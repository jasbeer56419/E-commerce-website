import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-col">
          <h2>VASTRAM</h2>
          <p>
            Discover timeless elegance with handcrafted sarees,
            designer lehengas, luxury suits and bridal couture.
          </p>
        </div>

        <div className="footer-col">
          <h3>Quick Links</h3>
          <ul>
            <li>Home</li>
            <li>Categories</li>
            <li>Collections</li>
            <li>Reviews</li>
            <li>Blog</li>
          </ul>
        </div>

        <div className="footer-col">
          <h3>Customer Care</h3>
          <ul>
            <li>Shipping Policy</li>
            <li>Return Policy</li>
            <li>Privacy Policy</li>
            <li>Terms & Conditions</li>
          </ul>
        </div>

        <div className="footer-col">
          <h3>Follow Us</h3>
          <ul>
            <li>Instagram</li>
            <li>Facebook</li>
            <li>Pinterest</li>
            <li>YouTube</li>
          </ul>
        </div>

      </div>

      <div className="footer-bottom">
        © 2026 VASTRAM. All Rights Reserved.
      </div>
    </footer>
  );
}

export default Footer;