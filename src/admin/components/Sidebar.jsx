import { NavLink } from "react-router-dom";
import "../../styles/sidebar.css";
import {
  DashboardIcon,
  ProductsIcon,
  OrdersIcon,
  CustomersIcon,
  AnalyticsIcon,
  MessagesIcon,
  SettingsIcon,
  LogoutIcon,
} from "./icons";

const menu = [
  { to: "/admin", label: "ډشبورډ", icon: DashboardIcon, end: true },
  { to: "/admin/products", label: "محصولات", icon: ProductsIcon },
  { to: "/admin/orders", label: "آرډرونه", icon: OrdersIcon },
  { to: "/admin/customers", label: "پېرودونکي", icon: CustomersIcon },
  { to: "/admin/analytics", label: "تحلیل", icon: AnalyticsIcon },
  { to: "/admin/messages", label: "پیغامونه", icon: MessagesIcon },
  { to: "/admin/settings", label: "تنظیمات", icon: SettingsIcon },
  { to: "/", label: "وتل", icon: LogoutIcon },
];

function Sidebar({ collapsed = false }) {
  return (
    <aside className={`admin-sidebar ${collapsed ? "collapsed" : ""}`} aria-label="د ادمین نیویګیشن">
      <div className="sidebar-top">
        <div className="sidebar-brand">صمدي مدیر</div>
      </div>
      <nav className="sidebar-nav" aria-label="منو">
        <ul>
          {menu.map((m) => {
            const Icon = m.icon;
            return (
              <li key={m.label}>
                <NavLink to={m.to} end={m.end} className={({ isActive }) => (isActive ? "nav-item active" : "nav-item")}>
                  <span className="icon"><Icon /></span>
                  {!collapsed && <span className="label">{m.label}</span>}
                </NavLink>
              </li>
            );
          })}
        </ul>
      </nav>
      <div className="sidebar-footer">
        {!collapsed ? <small>© ۲۰۲۶ صمدي</small> : <small>© ۲۰۲۶</small>}
      </div>
    </aside>
  );
}

export default Sidebar;
