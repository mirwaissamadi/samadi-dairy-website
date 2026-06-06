import { useState } from 'react';
import { FiBell, FiMenu, FiUser, FiChevronDown, FiSearch } from 'react-icons/fi';
import '../../styles/dashboard.css';

function Topbar({ collapsed, onToggle }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="admin-header">
      <div className="header-left">
        <button className="icon-btn menu-toggle" onClick={onToggle} aria-label="Toggle sidebar"><FiMenu /></button>
        <div className="admin-title">صمدي لبنیات - مديري ډشبورډ</div>
      </div>

      <div className="header-right">
        <div className="search-wrap">
          <FiSearch className="search-icon" />
          <input placeholder="لټون په ډشبورډ کې..." aria-label="لټون" />
        </div>

        <button className="icon-btn bell" aria-label="خبرتیاوې">
          <FiBell />
          <span className="badge">3</span>
        </button>

        <div className="profile" onClick={() => setOpen((s) => !s)}>
          <div className="profile-left"><FiUser /></div>
          <div className="profile-right">
            <div className="name">مدیر</div>
            <div className="caret"><FiChevronDown /></div>
          </div>
        </div>

        {open && (
          <div className="profile-menu">
            <button>پروفایل</button>
            <button>وتل</button>
          </div>
        )}
      </div>
    </header>
  );
}

export default Topbar;
