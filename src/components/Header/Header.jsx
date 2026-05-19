import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate, useLocation } from 'react-router-dom';
import { toggleDarkMode } from '../../features/theme/themeSlice';

const titleMap = {
  '/dashboard': { title: 'Dashboard', sub: 'Overview of farm performance' },
  '/products': { title: 'Products', sub: 'Manage inventory and stock' },
  '/orders': { title: 'Orders', sub: 'Track customer purchases' },
  '/customers': { title: 'Customers', sub: 'Manage your customer base' },
  '/settings': { title: 'User Settings', sub: 'Update your profile and preferences' }
};

const Header = ({ onSidebarToggle }) => {
  const user = useSelector((s) => s.user);
  const dark = useSelector((s) => s.theme.dark);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const meta = titleMap[pathname] || { title: 'Urban Harvest', sub: '' };

  return (
    <header className="header">
      <div className="row" style={{ gap: 14 }}>
        <button className="sidebar-toggle" onClick={onSidebarToggle} aria-label="open menu">
          <i className="fas fa-bars"></i>
        </button>
        <div>
          <div className="header-title">{meta.title}</div>
          <div className="header-sub">{meta.sub}</div>
        </div>
      </div>

      <div className="header-search hidden-mobile">
        <i className="fas fa-search"></i>
        <input placeholder="Search products, orders, customers..." />
      </div>

      <div className="header-right">
        <button className="header-icon-btn" aria-label="notifications">
          <i className="fas fa-bell"></i>
        </button>
        <button
          className="header-icon-btn theme-toggle"
          onClick={() => dispatch(toggleDarkMode())}
          aria-label="toggle dark mode"
          title={dark ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          <i className={`fas fa-${dark ? 'sun' : 'moon'}`}></i>
        </button>
        <button
          className="header-user"
          onClick={() => navigate('/settings')}
          aria-label="open settings"
        >
          <img src={user.avatar} alt={user.name} />
          <div className="text hidden-mobile">
            <div className="name">{user.name}</div>
            <div className="role">{user.role}</div>
          </div>
        </button>
      </div>
    </header>
  );
};

export default Header;
