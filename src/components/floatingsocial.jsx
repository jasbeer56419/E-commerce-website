import { FaInstagram, FaWhatsapp } from "react-icons/fa";
import { IoCall } from "react-icons/io5";
import "./floatingSocial.css";

function FloatingSocials() {
  return (
    <div className="floating-socials">
      <a href="#" className="social-btn instagram">
        <FaInstagram />
      </a>

      <a href="#" className="social-btn whatsapp">
        <FaWhatsapp />
      </a>

      <a href="tel:+911234567890" className="social-btn call">
        <IoCall />
      </a>
    </div>
  );
}

export default FloatingSocials;