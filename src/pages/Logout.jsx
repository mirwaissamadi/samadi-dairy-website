import { Link } from "react-router-dom";
import "../styles/logout.css";

function Logout() {
  return (
    <div className="logout-page">
      <div className="logout-card">
        <strong>ستاسو د وتلو پروسه ترسره شوه</strong>
        <p>تاسو بریالی لاګ آوټ شوی یاست. د صمدي لبنیاتو ویب پاڼې ته د بیاکتنې لپاره لاندې تڼۍ وکاروئ.</p>
        <Link to="/" className="logout-button">کور ته ستنېدل</Link>
      </div>
    </div>
  );
}

export default Logout;
