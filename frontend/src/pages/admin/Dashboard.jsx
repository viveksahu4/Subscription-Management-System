import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../utils/api';
import AdminHeader from './AdminHeader';
import '../user/Dashboard.css';
import './Admin.css';

const AdminDashboard = () => {
  const [stats, setStats] = useState({ users: 0, subscriptions: 0, active: 0, revenue: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      api.get('/users'),
      api.get('/subscription'),
      api.get('/reports/stats'),
    ])
      .then(([usersRes, subsRes, statsRes]) => {
        const subs = subsRes.data;
        const active = subs.filter((s) => s.status === 'active').length;
        const revenue = subsRes.data.reduce((sum, s) => sum + (s.price || 0), 0);
        setStats({
          users: usersRes.data.length,
          subscriptions: subs.length,
          active,
          revenue: statsRes.data.totalRevenue || revenue,
        });
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="portal-page">
      <div className="portal-container">
        <AdminHeader
          title="Admin Dashboard"
          subtitle="Monitor members, active plans, and overall gym revenue"
          action={
            <>
              <Link to="/admin/subscriptions" className="portal-btn-primary">
                Manage Plans
              </Link>
              <Link to="/admin/reports" className="portal-btn-ghost">
                View Reports
              </Link>
            </>
          }
        />

        {loading ? (
          <div className="loader" />
        ) : (
          <>
            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-card-top">
                  <h3>Total Users</h3>
                  <span className="stat-icon-pill" aria-hidden="true">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" stroke="currentColor" strokeWidth="2" />
                      <circle cx="9" cy="7" r="4" stroke="currentColor" strokeWidth="2" />
                      <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" stroke="currentColor" strokeWidth="2" />
                    </svg>
                  </span>
                </div>
                <p className="stat-value">{stats.users}</p>
                <p className="stat-hint">
                  <Link to="/admin/users" style={{ color: 'var(--primary)', fontWeight: 700 }}>
                    Manage Users →
                  </Link>
                </p>
              </div>

              <div className="stat-card">
                <div className="stat-card-top">
                  <h3>Total Subscriptions</h3>
                  <span className="stat-icon-pill" aria-hidden="true">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                      <rect x="2" y="5" width="20" height="14" rx="2" stroke="currentColor" strokeWidth="2" />
                      <path d="M2 10h20" stroke="currentColor" strokeWidth="2" />
                    </svg>
                  </span>
                </div>
                <p className="stat-value">{stats.subscriptions}</p>
                <p className="stat-hint">
                  <Link to="/admin/subscriptions" style={{ color: 'var(--primary)', fontWeight: 700 }}>
                    Manage Subscriptions →
                  </Link>
                </p>
              </div>

              <div className="stat-card">
                <div className="stat-card-top">
                  <h3>Active Plans</h3>
                  <span className="stat-icon-pill stat-icon-pill--accent" aria-hidden="true">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                      <path d="M22 4 12 14.01l-3-3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                </div>
                <p className="stat-value" style={{ color: 'var(--success)' }}>{stats.active}</p>
                <p className="stat-hint">Currently active memberships</p>
              </div>

              <div className="stat-card">
                <div className="stat-card-top">
                  <h3>Total Revenue</h3>
                  <span className="stat-icon-pill stat-icon-pill--accent" aria-hidden="true">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                      <path d="M6 3h12M6 8h12M6 13l8.5 8M6 13h3a4 4 0 0 0 0-8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                </div>
                <p className="stat-value">₹{Number(stats.revenue || 0).toLocaleString()}</p>
                <p className="stat-hint">Lifetime collected revenue</p>
              </div>
            </div>

            <h2 className="portal-section-title">Quick Admin Actions</h2>
            <div className="quick-actions-grid">
              <Link to="/admin/users" className="quick-action-tile">
                <span className="quick-tile-icon" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth="2" />
                    <path d="M4 20c0-3.5 3.6-6 8-6s8 2.5 8 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </span>
                <strong>Manage Users</strong>
                <span>Edit member names, update admin/user roles, or remove accounts.</span>
                <span className="quick-tile-cta">Open Users →</span>
              </Link>

              <Link to="/admin/subscriptions" className="quick-action-tile">
                <span className="quick-tile-icon" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                    <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </span>
                <strong>Plans &amp; Subscriptions</strong>
                <span>Create or edit gym plans and track every member&apos;s plan status.</span>
                <span className="quick-tile-cta">Manage Plans →</span>
              </Link>

              <Link to="/admin/reports" className="quick-action-tile">
                <span className="quick-tile-icon" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                    <path d="M3 3v18h18M7 14l4-4 4 3 5-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <strong>Revenue Reports</strong>
                <span>Filter revenue by date range, check active vs expired counts, and print PDF.</span>
                <span className="quick-tile-cta">View Reports →</span>
              </Link>

              <Link to="/admin/settings" className="quick-action-tile">
                <span className="quick-tile-icon" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="2" />
                    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" stroke="currentColor" strokeWidth="1.8" />
                  </svg>
                </span>
                <strong>Gym Settings</strong>
                <span>Configure gym display name, tax percentage, and billing currency.</span>
                <span className="quick-tile-cta">Open Settings →</span>
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
