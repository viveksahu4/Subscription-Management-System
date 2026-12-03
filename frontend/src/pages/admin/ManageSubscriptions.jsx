import React, { useEffect, useState, useMemo } from 'react';
import api from '../../utils/api';
import AdminHeader from './AdminHeader';
import '../user/Dashboard.css';
import '../user/Tables.css';
import './Admin.css';

const ManageSubscriptions = () => {
  const [subscriptions, setSubscriptions] = useState([]);
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showPlanForm, setShowPlanForm] = useState(false);
  const [planForm, setPlanForm] = useState({ name: '', duration: 1, price: 0, description: '' });
  const [editingPlanId, setEditingPlanId] = useState(null);
  const [editPlanForm, setEditPlanForm] = useState({ name: '', duration: 1, price: 0 });
  const [subFilter, setSubFilter] = useState('all');

  const fetchData = () => {
    Promise.all([
      api.get('/subscription'),
      api.get('/subscription/plans'),
    ])
      .then(([subsRes, plansRes]) => {
        setSubscriptions(subsRes.data);
        setPlans(plansRes.data);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(() => fetchData(), []);

  const handleAddPlan = (e) => {
    e.preventDefault();
    api.post('/subscription/plans', planForm)
      .then(() => {
        setShowPlanForm(false);
        setPlanForm({ name: '', duration: 1, price: 0, description: '' });
        fetchData();
      })
      .catch((err) => alert(err.response?.data?.message || 'Failed'));
  };

  const startEditPlan = (p) => {
    setEditingPlanId(p._id);
    setEditPlanForm({ name: p.name, duration: p.duration, price: p.price });
  };

  const saveEditPlan = () => {
    api.put(`/subscription/plans/${editingPlanId}`, {
      name: editPlanForm.name,
      duration: Number(editPlanForm.duration) || 1,
      price: Number(editPlanForm.price) || 0,
    })
      .then(() => {
        setEditingPlanId(null);
        fetchData();
      })
      .catch((err) => alert(err.response?.data?.message || 'Update failed'));
  };

  const deletePlan = (id) => {
    if (!window.confirm('Deactivate this plan?')) return;
    api.delete(`/subscription/plans/${id}`)
      .then(fetchData)
      .catch((err) => alert(err.response?.data?.message || 'Failed'));
  };

  const statusBadge = (status) => {
    const cls =
      status === 'active'
        ? 'badge-success'
        : status === 'expired'
          ? 'badge-danger'
          : 'badge-muted';
    return <span className={`badge ${cls}`}>{status}</span>;
  };

  const filteredSubs = useMemo(() => {
    if (subFilter === 'all') return subscriptions;
    return subscriptions.filter((s) => s.status === subFilter);
  }, [subscriptions, subFilter]);

  return (
    <div className="portal-page">
      <div className="portal-container">
        <AdminHeader
          title="Plans & Subscriptions"
          subtitle="Create pricing tiers, adjust plan rates, and monitor member subscriptions"
          action={
            <button
              type="button"
              className="portal-btn-primary"
              onClick={() => setShowPlanForm((prev) => !prev)}
            >
              {showPlanForm ? 'Close Form' : '+ Create New Plan'}
            </button>
          }
        />

        {showPlanForm && (
          <div className="admin-form-card">
            <h3>Create New Subscription Plan</h3>
            <form onSubmit={handleAddPlan}>
              <div className="admin-form-grid">
                <div className="profile-field">
                  <label htmlFor="plan-name">Plan Name</label>
                  <div className="profile-input-wrap">
                    <input
                      id="plan-name"
                      placeholder="e.g. Half-Yearly"
                      value={planForm.name}
                      onChange={(e) => setPlanForm((f) => ({ ...f, name: e.target.value }))}
                      required
                    />
                  </div>
                </div>
                <div className="profile-field">
                  <label htmlFor="plan-duration">Duration (months)</label>
                  <div className="profile-input-wrap">
                    <input
                      id="plan-duration"
                      type="number"
                      min="1"
                      value={planForm.duration}
                      onChange={(e) => setPlanForm((f) => ({ ...f, duration: +e.target.value }))}
                      required
                    />
                  </div>
                </div>
                <div className="profile-field">
                  <label htmlFor="plan-price">Price (₹)</label>
                  <div className="profile-input-wrap">
                    <input
                      id="plan-price"
                      type="number"
                      min="0"
                      value={planForm.price}
                      onChange={(e) => setPlanForm((f) => ({ ...f, price: +e.target.value }))}
                      required
                    />
                  </div>
                </div>
                <div className="profile-field">
                  <label htmlFor="plan-desc">Description</label>
                  <div className="profile-input-wrap">
                    <input
                      id="plan-desc"
                      placeholder="e.g. 6 months full access"
                      value={planForm.description}
                      onChange={(e) => setPlanForm((f) => ({ ...f, description: e.target.value }))}
                    />
                  </div>
                </div>
              </div>
              <button type="submit" className="profile-submit-btn" style={{ marginTop: '1.1rem' }}>
                Create Plan
              </button>
            </form>
          </div>
        )}

        <div className="admin-section-head">
          <h2>Membership Plans ({plans.length})</h2>
        </div>
        <div className="table-card" style={{ marginBottom: '2rem' }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>Plan Name</th>
                <th>Duration</th>
                <th>Price</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {plans.map((p) => (
                <tr key={p._id}>
                  <td className="table-strong">
                    {editingPlanId === p._id ? (
                      <input
                        className="inline-control"
                        value={editPlanForm.name}
                        onChange={(e) => setEditPlanForm((f) => ({ ...f, name: e.target.value }))}
                      />
                    ) : (
                      p.name
                    )}
                  </td>
                  <td>
                    {editingPlanId === p._id ? (
                      <input
                        type="number"
                        min="1"
                        className="inline-control"
                        value={editPlanForm.duration}
                        onChange={(e) => setEditPlanForm((f) => ({ ...f, duration: e.target.value }))}
                      />
                    ) : (
                      `${p.duration} month(s)`
                    )}
                  </td>
                  <td className="table-strong">
                    {editingPlanId === p._id ? (
                      <input
                        type="number"
                        min="0"
                        className="inline-control"
                        value={editPlanForm.price}
                        onChange={(e) => setEditPlanForm((f) => ({ ...f, price: e.target.value }))}
                      />
                    ) : (
                      `₹${p.price}`
                    )}
                  </td>
                  <td>
                    <div className="table-actions">
                      {editingPlanId === p._id ? (
                        <>
                          <button
                            type="button"
                            className="admin-btn-sm admin-btn-sm--primary"
                            onClick={saveEditPlan}
                          >
                            Save
                          </button>
                          <button
                            type="button"
                            className="admin-btn-sm"
                            onClick={() => setEditingPlanId(null)}
                          >
                            Cancel
                          </button>
                        </>
                      ) : (
                        <>
                          <button
                            type="button"
                            className="admin-btn-sm"
                            onClick={() => startEditPlan(p)}
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            className="admin-btn-sm admin-btn-sm--danger"
                            onClick={() => deletePlan(p._id)}
                          >
                            Delete
                          </button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="admin-section-head">
          <h2>Member Subscriptions ({filteredSubs.length})</h2>
          <div className="admin-filter-pills">
            {['all', 'active', 'expired'].map((st) => (
              <button
                key={st}
                type="button"
                className={`admin-pill-btn ${subFilter === st ? 'is-active' : ''}`}
                onClick={() => setSubFilter(st)}
              >
                {st.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="loader" />
        ) : filteredSubs.length === 0 ? (
          <div className="table-empty-card">
            <h3>No subscriptions in this filter</h3>
            <p>Try switching back to ALL to view every member plan.</p>
          </div>
        ) : (
          <div className="table-card">
            <table className="data-table">
              <thead>
                <tr>
                  <th>User</th>
                  <th>Plan</th>
                  <th>Price</th>
                  <th>Start</th>
                  <th>End</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {filteredSubs.map((s) => (
                  <tr key={s._id}>
                    <td className="table-strong">{s.user?.name || s.user?.email || '—'}</td>
                    <td>{s.plan}</td>
                    <td className="table-strong">₹{s.price}</td>
                    <td>{new Date(s.startDate).toLocaleDateString()}</td>
                    <td>{new Date(s.endDate).toLocaleDateString()}</td>
                    <td>{statusBadge(s.status)}</td>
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

export default ManageSubscriptions;
