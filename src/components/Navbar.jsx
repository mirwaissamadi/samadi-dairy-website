import { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import "../styles/navbar.css";
import logo from "../images/logo.png";
import { navItems, navButton } from "../data/navigation";

function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [location]);

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <NavLink to="/" end className="brand" onClick={() => setOpen(false)}>
          <img src={logo} alt="لوګو" />
          <span>صمدي لبنیات</span>
        </NavLink>
        <nav
          id="primary-navigation"
          className={`nav-links ${open ? "open" : ""}`}
          aria-label="اصلي نیویګیشن"
        >
          <ul className="nav-list">
            {navItems.map((item) => (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  end={item.end}
                  className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
            <li>
              <NavLink
                to={navButton.path}
                className={({ isActive }) =>
                  isActive ? "nav-link active nav-button" : "nav-link nav-button"
                }
              >
                {navButton.label}
              </NavLink>
            </li>
          </ul>
        </nav>
        <button
          className="menu-toggle"
          onClick={() => setOpen((value) => !value)}
          aria-controls="primary-navigation"
          aria-expanded={open}
          aria-label="مینځپانګه"
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}

export default Navbar;
