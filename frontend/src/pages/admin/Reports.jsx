import React, { useEffect, useState } from 'react';
import api from '../../utils/api';
import AdminHeader from './AdminHeader';
import '../user/Dashboard.css';
import '../user/Tables.css';
import './Admin.css';

const AdminReports = () => {
  const [stats, setStats] = useState({ byStatus: [], totalRevenue: 0 });
  const [reports, setReports] = useState([]);
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [loading, setLoading] = useState(true);

  const fetchStats = (fromDate = from, toDate = to) => {
    const params = {};
    if (fromDate) params.from = fromDate;
    if (toDate) params.to = toDate;
    return api.get('/reports/stats', { params })
      .then((res) => setStats(res.data))
      .catch(console.error);
  };

  const fetchReports = () => {
    return api.get('/reports')
      .then((res) => setReports(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchStats();
    fetchReports();
  }, []);

  const handleFilter = () => {
    setLoading(true);
    Promise.all([fetchStats(from, to), fetchReports()]).finally(() => setLoading(false));
  };

  const handleReset = () => {
    setFrom('');
    setTo('');
    setLoading(true);
    Promise.all([fetchStats('', ''), fetchReports()]).finally(() => setLoading(false));
  };

  return (
    <div className="portal-page">
      <div className="portal-container">
        <AdminHeader
          title="Revenue & Reports"
          subtitle="Filter revenue by date, track active vs expired plans, and export PDF"
          action={
            <button type="button" className="portal-btn-primary" onClick={() => window.print()}>
              Print / Save PDF
            </button>
          }
        />

        <div className="admin-date-bar">
          <div className="admin-date-fields">
            <div className="admin-date-field">
              <label htmlFor="report-from">From Date</label>
              <input
                id="report-from"
                type="date"
                value={from}
                onChange={(e) => setFrom(e.target.value)}
              />
            </div>
            <div className="admin-date-field">
              <label htmlFor="report-to">To Date</label>
              <input
                id="report-to"
                type="date"
                value={to}
                onChange={(e) => setTo(e.target.value)}
              />
            </div>
          </div>

          <div className="table-actions">
            <button type="button" className="portal-btn-primary" onClick={handleFilter}>
              Apply Filter
            </button>
            {(from || to) && (
              <button type="button" className="admin-btn-sm" onClick={handleReset}>
                Reset
              </button>
            )}
          </div>
        </div>

        <div className="stats-grid">
          <div className="stat-card">
            <h3>Total Revenue</h3>
            <p className="stat-value">₹{Number(stats.totalRevenue || 0).toLocaleString()}</p>
            <p className="stat-hint">Filtered total collection</p>
          </div>
          {stats.byStatus?.map((s) => (
            <div key={s._id} className="stat-card">
              <h3>{s._id} Plans</h3>
              <p
                className="stat-value"
                style={{ color: s._id === 'active' ? 'var(--success)' : 'var(--text)' }}
              >
                {s.count}
              </p>
              <p className="stat-hint">Subscriptions in this status</p>
            </div>
          ))}
        </div>

        <div className="admin-section-head">
          <h2>All Transaction Reports ({reports.length})</h2>
        </div>

        {loading ? (
          <div className="loader" />
        ) : reports.length === 0 ? (
          <div className="table-empty-card">
            <h3>No report entries found</h3>
            <p>Payments and membership activations will appear here automatically.</p>
          </div>
        ) : (
          <div className="table-card">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>User</th>
                  <th>Type</th>
                  <th>Amount</th>
                  <th>Description</th>
                </tr>
              </thead>
              <tbody>
                {reports.map((r) => (
                  <tr key={r._id}>
                    <td>{new Date(r.date).toLocaleDateString()}</td>
                    <td className="table-strong">{r.user?.name || r.user?.email || '—'}</td>
                    <td>
                      <span className="badge badge-muted">{r.type}</span>
                    </td>
                    <td className="table-strong">₹{r.amount || 0}</td>
                    <td>{r.description || '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminReports;
