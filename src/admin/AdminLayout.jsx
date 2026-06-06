import { Outlet } from "react-router-dom";
import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import "../styles/dashboard.css";
import "../styles/sidebar.css";

function AdminLayout() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="admin-shell">
      <Sidebar collapsed={collapsed} />
      <div className="admin-main">
        <Topbar collapsed={collapsed} onToggle={() => setCollapsed((c) => !c)} />
        <main className="admin-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default AdminLayout;
