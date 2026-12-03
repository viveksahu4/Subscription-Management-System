import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../utils/api';
import './Dashboard.css';
import './Tables.css';

const MySubscriptions = () => {
  const [subscriptions, setSubscriptions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/subscription')
      .then((res) => setSubscriptions(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const statusBadge = (status) => {
    const cls =
      status === 'active'
        ? 'badge-success'
        : status === 'expired'
          ? 'badge-danger'
          : 'badge-muted';
    return <span className={`badge ${cls}`}>{status}</span>;
  };

  const activeCount = subscriptions.filter((s) => s.status === 'active').length;
  const totalSpent = subscriptions.reduce((acc, s) => acc + (Number(s.price) || 0), 0);

  return (
    <div className="portal-page">
      <div className="portal-container">
        <div className="page-header">
          <div>
            <h1>My Subscriptions</h1>
            <p>Track your active gym plans, validity dates, and renewal history</p>
          </div>
          <Link to="/purchase" className="portal-btn-primary">
            + Purchase New Plan
          </Link>
        </div>

        {loading ? (
          <div className="loader" />
        ) : subscriptions.length === 0 ? (
          <div className="table-empty-card">
            <h3>No subscriptions yet</h3>
            <p>Choose a Monthly, Quarterly, or Yearly membership to start training today.</p>
            <Link to="/purchase" className="portal-btn-primary">
              Explore Plans →
            </Link>
          </div>
        ) : (
          <>
            <div className="stats-grid">
              <div className="stat-card">
                <h3>Total Plans</h3>
                <p className="stat-value">{subscriptions.length}</p>
              </div>
              <div className="stat-card">
                <h3>Active Plans</h3>
                <p className="stat-value" style={{ color: 'var(--success)' }}>
                  {activeCount}
                </p>
              </div>
              <div className="stat-card">
                <h3>Total Invested</h3>
                <p className="stat-value">₹{totalSpent.toLocaleString()}</p>
              </div>
            </div>

            <div className="table-card">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Plan</th>
                    <th>Duration</th>
                    <th>Price</th>
                    <th>Start Date</th>
                    <th>End Date</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {subscriptions.map((s) => (
                    <tr key={s._id}>
                      <td className="table-strong">{s.plan}</td>
                      <td>{s.duration} month(s)</td>
                      <td className="table-strong">₹{s.price}</td>
                      <td>{new Date(s.startDate).toLocaleDateString()}</td>
                      <td>{new Date(s.endDate).toLocaleDateString()}</td>
                      <td>{statusBadge(s.status)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default MySubscriptions;
