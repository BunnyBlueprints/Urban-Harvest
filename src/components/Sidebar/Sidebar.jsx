import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { logout } from '../../features/auth/authSlice';

const navItems = [
  { to: '/dashboard', label: 'Dashboard', icon: 'fas fa-chart-pie' },
  { to: '/products', label: 'Products', icon: 'fas fa-box' },
  { to: '/orders', label: 'Orders', icon: 'fas fa-shopping-cart' },
  { to: '/customers', label: 'Customers', icon: 'fas fa-users' }
];

const Sidebar = ({ open, onClose }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <>
      {open && <div className="sidebar-backdrop" onClick={onClose} />}
      <aside className={`sidebar ${open ? 'open' : ''}`}>
        <div className="sidebar-brand">
          <div className="logo"><span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>eco</span></div>
          <div>
            <div className="brand-name">Urban Harvest</div>
            <div className="brand-sub">Farm Management</div>
          </div>
        </div>

        <nav className="sidebar-nav">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={onClose}
              className={({ isActive }) => `sidebar-item ${isActive ? 'active' : ''}`}
            >
              <i className={item.icon}></i>
              <span>{item.label}</span>
            </NavLink>
          ))}

          <div className="sidebar-section-title">Account</div>
          <NavLink
            to="/settings"
            onClick={onClose}
            className={({ isActive }) => `sidebar-item ${isActive ? 'active' : ''}`}
          >
            <i className="fas fa-cog"></i>
            <span>General Settings</span>
          </NavLink>
        </nav>

        <button className="sidebar-logout" onClick={handleLogout}>
          <i className="fas fa-sign-out-alt"></i>
          <span>Logout</span>
        </button>
      </aside>
    </>
  );
};

export default Sidebar;
