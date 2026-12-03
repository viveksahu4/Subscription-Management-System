import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const ADMIN_TABS = [
  { to: '/admin', label: 'Overview' },
  { to: '/admin/users', label: 'Manage Users' },
  { to: '/admin/subscriptions', label: 'Plans & Subscriptions' },
  { to: '/admin/reports', label: 'Reports & Revenue' },
  { to: '/admin/settings', label: 'Settings' },
];

const AdminHeader = ({ title, subtitle, action }) => {
  const { pathname } = useLocation();

  return (
    <div className="admin-top-wrap">
      <div className="member-welcome-banner admin-hero-banner">
        <div className="member-welcome-left">
          <div className="member-avatar-lg" aria-hidden="true">AD</div>
          <div>
            <span className="member-eyebrow">ADMIN CONTROL CENTER</span>
            <h1>{title}</h1>
            <p className="member-welcome-sub">{subtitle}</p>
          </div>
        </div>
        {action && <div className="member-welcome-actions">{action}</div>}
      </div>

      <nav className="admin-subnav" aria-label="Admin sections">
        {ADMIN_TABS.map((tab) => (
          <Link
            key={tab.to}
            to={tab.to}
            className={`admin-subnav-tab ${pathname === tab.to ? 'is-active' : ''}`}
          >
            {tab.label}
          </Link>
        ))}
      </nav>
    </div>
  );
};

export default AdminHeader;
