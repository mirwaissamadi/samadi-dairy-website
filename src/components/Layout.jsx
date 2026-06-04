import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import "../styles/layout.css";

function Layout() {
  return (
    <div className="layout-shell">
      <Navbar />
      <main className="page-content" id="main-content">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

export default Layout;
