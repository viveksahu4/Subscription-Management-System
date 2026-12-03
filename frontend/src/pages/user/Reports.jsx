import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../utils/api';
import './Dashboard.css';
import './Tables.css';

const UserReports = () => {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/reports')
      .then((res) => setReports(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const totalAmount = reports.reduce((acc, r) => acc + (Number(r.amount) || 0), 0);

  return (
    <div className="portal-page">
      <div className="portal-container">
        <div className="page-header">
          <div>
            <h1>Subscription &amp; Payment History</h1>
            <p>Clear log of your membership payments and plan activations</p>
          </div>
          <Link to="/purchase" className="portal-btn-primary">
            Purchase Plan
          </Link>
        </div>

        {loading ? (
          <div className="loader" />
        ) : reports.length === 0 ? (
          <div className="table-empty-card">
            <h3>No payment records yet</h3>
            <p>Once you activate a membership plan, all receipts and dates will appear here.</p>
            <Link to="/purchase" className="portal-btn-primary">
              Browse Plans →
            </Link>
          </div>
        ) : (
          <>
            <div className="stats-grid">
              <div className="stat-card">
                <h3>Total Transactions</h3>
                <p className="stat-value">{reports.length}</p>
              </div>
              <div className="stat-card">
                <h3>Total Paid</h3>
                <p className="stat-value">₹{totalAmount.toLocaleString()}</p>
              </div>
              <div className="stat-card">
                <h3>Latest Activity</h3>
                <p className="stat-value" style={{ fontSize: '1.25rem' }}>
                  {new Date(reports[0].date).toLocaleDateString()}
                </p>
              </div>
            </div>

            <div className="table-card">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Type</th>
                    <th>Amount</th>
                    <th>Description</th>
                  </tr>
                </thead>
                <tbody>
                  {reports.map((r) => (
                    <tr key={r._id}>
                      <td>{new Date(r.date).toLocaleDateString()}</td>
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
          </>
        )}
      </div>
    </div>
  );
};

export default UserReports;
