import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { getInitials } from '../../utils/format';
import api from '../../utils/api';
import './Dashboard.css';

const UserDashboard = () => {
  const { user } = useAuth();
  const [subscriptions, setSubscriptions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/subscription')
      .then((res) => setSubscriptions(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const activeSub = subscriptions.find((s) => s.status === 'active');
  const daysLeft = activeSub
    ? Math.max(0, Math.ceil((new Date(activeSub.endDate) - new Date()) / (1000 * 60 * 60 * 24)))
    : 0;

  const totalDays = activeSub
    ? Math.max(
        1,
        Math.ceil((new Date(activeSub.endDate) - new Date(activeSub.startDate)) / (1000 * 60 * 60 * 24))
      )
    : 1;
  const progressPct = activeSub ? Math.min(100, Math.round((daysLeft / totalDays) * 100)) : 0;

  return (
    <div className="portal-page user-dashboard">
      <div className="portal-container">
        {/* Welcome Hero Card */}
        <section className="member-welcome-banner">
          <div className="member-welcome-left">
            <div className="member-avatar-lg" aria-hidden="true">
              {getInitials(user?.name)}
            </div>
            <div>
              <span className="member-eyebrow">MEMBER WORKSPACE</span>
              <h1>Welcome, {user?.name || 'Member'}</h1>
              <p className="member-welcome-sub">
                {activeSub
                  ? `Your ${activeSub.plan} membership is active — keep the momentum going!`
                  : 'Activate a plan to unlock full gym floor, group classes, spa, and pool access.'}
              </p>
            </div>
          </div>

          <div className="member-welcome-actions">
            <Link to="/purchase" className="portal-btn-primary">
              {activeSub ? 'Upgrade / Renew Plan' : 'Purchase Plan'}
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
            <Link to="/classes" className="portal-btn-ghost">
              Browse Classes
            </Link>
          </div>
        </section>

        {loading ? (
          <div className="loader" />
        ) : (
          <>
            {/* Stats Row */}
            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-card-top">
                  <h3>Active Plan</h3>
                  <span className="stat-icon-pill stat-icon-pill--accent" aria-hidden="true">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                      <path d="M12 2l3 7h7l-5.5 4.2L18.5 21 12 16.8 5.5 21l2-7.8L2 9h7l3-7z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
                    </svg>
                  </span>
                </div>
                <p className="stat-value">{activeSub ? activeSub.plan : 'No Active Plan'}</p>
                <p className="stat-hint">
                  {activeSub ? `₹${activeSub.price} • ${activeSub.duration} month(s)` : 'Choose Monthly, Quarterly or Yearly'}
                </p>
              </div>

              <div className="stat-card">
                <div className="stat-card-top">
                  <h3>Expiry Date</h3>
                  <span className="stat-icon-pill" aria-hidden="true">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                      <rect x="3" y="4" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="2" />
                      <path d="M16 2v4M8 2v4M3 10h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                  </span>
                </div>
                <p className="stat-value">
                  {activeSub ? new Date(activeSub.endDate).toLocaleDateString() : '—'}
                </p>
                <p className="stat-hint">
                  {activeSub ? 'Auto-tracked membership validity' : 'Activates immediately on payment'}
                </p>
              </div>

              <div className="stat-card">
                <div className="stat-card-top">
                  <h3>Days Remaining</h3>
                  <span className="stat-icon-pill" aria-hidden="true">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
                      <path d="M12 6v6l4 2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                  </span>
                </div>
                <p className="stat-value">{daysLeft}</p>
                <p className="stat-hint">
                  {activeSub ? `${progressPct}% of plan cycle remaining` : 'Start today for full access'}
                </p>
              </div>

              <div className="stat-card">
                <div className="stat-card-top">
                  <h3>Total Plans</h3>
                  <span className="stat-icon-pill" aria-hidden="true">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                      <path d="M9 11l3 3L22 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                  </span>
                </div>
                <p className="stat-value">{subscriptions.length}</p>
                <p className="stat-hint">Recorded in your account</p>
              </div>
            </div>

            {/* Active Plan Progress or Empty CTA */}
            {activeSub ? (
              <div className="membership-status-card">
                <div style={{ flex: 1 }}>
                  <span className="status-card-kicker">MEMBERSHIP STATUS • ACTIVE</span>
                  <h2>{activeSub.plan} Plan in Progress</h2>
                  <p>
                    Started on {new Date(activeSub.startDate).toLocaleDateString()} and valid until{' '}
                    {new Date(activeSub.endDate).toLocaleDateString()}. Enjoy gym floor, studio
                    classes, and fitness calculators anytime.
                  </p>
                  <div className="progress-track" aria-label={`${progressPct}% remaining`}>
                    <div className="progress-fill" style={{ width: `${progressPct}%` }} />
                  </div>
                </div>
                <Link to="/subscriptions" className="portal-btn-primary">
                  View Plan Details
                </Link>
              </div>
            ) : (
              <div className="membership-status-card membership-status-card--empty">
                <div>
                  <span className="status-card-kicker">GET STARTED</span>
                  <h2>You don&apos;t have an active subscription yet</h2>
                  <p>
                    Pick from Monthly (₹500), Quarterly (₹1,200), or Yearly (₹4,500) memberships and
                    activate via instant UPI payment.
                  </p>
                </div>
                <Link to="/purchase" className="portal-btn-primary">
                  Purchase a Plan →
                </Link>
              </div>
            )}

            {/* Quick Actions Grid */}
            <h2 className="portal-section-title">Quick Actions</h2>
            <div className="quick-actions-grid">
              <Link to="/subscriptions" className="quick-action-tile">
                <span className="quick-tile-icon" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                    <rect x="2" y="5" width="20" height="14" rx="2" stroke="currentColor" strokeWidth="2" />
                    <path d="M2 10h20" stroke="currentColor" strokeWidth="2" />
                  </svg>
                </span>
                <strong>My Subscriptions</strong>
                <span>Check active dates, status badges, and past plan history.</span>
                <span className="quick-tile-cta">View Plans →</span>
              </Link>

              <Link to="/purchase" className="quick-action-tile">
                <span className="quick-tile-icon" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                    <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </span>
                <strong>Purchase New Plan</strong>
                <span>Compare Monthly, Quarterly, and Yearly packages with UPI checkout.</span>
                <span className="quick-tile-cta">Explore Pricing →</span>
              </Link>

              <Link to="/reports" className="quick-action-tile">
                <span className="quick-tile-icon" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" stroke="currentColor" strokeWidth="2" />
                    <path d="M14 2v6h6M8 13h8M8 17h5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </span>
                <strong>Payment History</strong>
                <span>Review your receipts, transaction dates, and subscription logs.</span>
                <span className="quick-tile-cta">View Reports →</span>
              </Link>

              <Link to="/profile" className="quick-action-tile">
                <span className="quick-tile-icon" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth="2" />
                    <path d="M4 20c0-3.5 3.6-6 8-6s8 2.5 8 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </span>
                <strong>Profile &amp; Security</strong>
                <span>Update your account name or change your password anytime.</span>
                <span className="quick-tile-cta">Manage Profile →</span>
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default UserDashboard;
