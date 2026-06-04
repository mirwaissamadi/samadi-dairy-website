import { Link } from "react-router-dom";
import "../styles/footer.css";
import facebook from "../images/facebook.png";
import instagram from "../images/instagram.png";
import whatsapp from "../images/whatsapp.png";
import tiktok from "../images/tiktok.png";
import { footerLinks } from "../data/navigation";

const socialLinks = [
  { href: "https://www.facebook.com", label: "فېسبوک", icon: facebook },
  { href: "https://www.instagram.com", label: "انسټاګرام", icon: instagram },
  { href: "https://www.whatsapp.com", label: "واټساپ", icon: whatsapp },
  { href: "https://www.tiktok.com", label: "ټک ټاک", icon: tiktok },
];

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div className="footer-column footer-about">
          <h4>صمدي لبنیات</h4>
          <p>تازه شیدې، پاک پنیر او باکیفیته لبنیات د هرې کورنۍ لپاره.</p>
        </div>
        <nav className="footer-column footer-links" aria-label="فوتر لینکونه">
          <h4>پاڼې</h4>
          <ul className="footer-list">
            {footerLinks.map((item) => (
              <li key={item.path}>
                <Link to={item.path}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="footer-column footer-contact">
          <h4>د اړیکې معلومات</h4>
          <div className="contact-details">
            <a href="tel:+93794630276">۰۷۹۴۶۳۰۲۷۶</a>
            <a href="mailto:mirwaissamadi64@gmail.com">mirwaissamadi64@gmail.com</a>
            <p>هرات ، افغانستان</p>
          </div>
        </div>
        <div className="footer-column footer-social">
          <h4>ټولنیزې شبکې</h4>
          <div className="social-bar" aria-label="ټولنیزې شبکې">
            {socialLinks.map((item) => (
              <a
                key={item.label}
                className="social-icon"
                href={item.href}
                target="_blank"
                rel="noreferrer"
              >
                <img src={item.icon} alt={item.label} />
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="footer-bottom">© 2026 صمدي د لبنیاتو خدمات. ټول حقوق خوندي دي.</div>
    </footer>
  );
}

export default Footer;
