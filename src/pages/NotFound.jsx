import { Link } from "react-router-dom";
import "../styles/layout.css";

function NotFound() {
  return (
    <section className="notfound-page">
      <div className="notfound-card">
        <h1>پاڼه ونه موندل شوه</h1>
        <p>ممکنه لینک ناسم وي یا دا پاڼه له منځه تللې وي. مهرباني وکړئ اصلي پاڼې ته بیرته لاړ شئ.</p>
        <Link to="/" className="hero-button">
          کور ته ستنېدل
        </Link>
      </div>
    </section>
  );
}

export default NotFound;
