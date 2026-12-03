import React, { useEffect, useState } from 'react';
import api from '../../utils/api';
import AdminHeader from './AdminHeader';
import '../user/Dashboard.css';
import './Admin.css';

const Settings = () => {
  const [settings, setSettings] = useState({ gymName: '', tax: 0, currency: 'INR' });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState(null);

  useEffect(() => {
    api.get('/settings')
      .then((res) => setSettings(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const handleSave = (e) => {
    e.preventDefault();
    setSaving(true);
    setFeedback(null);
    api.put('/settings', settings)
      .then((res) => {
        setSettings(res.data);
        setFeedback({ type: 'success', text: 'Gym configuration saved successfully.' });
      })
      .catch((err) =>
        setFeedback({
          type: 'error',
          text: err.response?.data?.message || 'Save failed. Please try again.',
        })
      )
      .finally(() => setSaving(false));
  };

  return (
    <div className="portal-page">
      <div className="portal-container">
        <AdminHeader
          title="Gym Settings"
          subtitle="Configure club branding, GST/tax rate, and billing currency"
        />

        {loading ? (
          <div className="loader" />
        ) : (
          <div className="admin-settings-grid">
            <div className="profile-card">
              <h2>Billing &amp; Club Configuration</h2>
              <p className="profile-card-sub">
                Changes apply to membership invoices and tax calculations across the system.
              </p>

              <form className="profile-form" onSubmit={handleSave}>
                <div className="profile-field">
                  <label htmlFor="set-gym-name">Gym Display Name</label>
                  <div className="profile-input-wrap">
                    <input
                      id="set-gym-name"
                      value={settings.gymName || ''}
                      onChange={(e) => setSettings((s) => ({ ...s, gymName: e.target.value }))}
                      placeholder="The CStech Gym"
                      required
                    />
                  </div>
                </div>

                <div className="profile-field">
                  <label htmlFor="set-tax">Tax / GST (%)</label>
                  <div className="profile-input-wrap">
                    <input
                      id="set-tax"
                      type="number"
                      min="0"
                      step="0.01"
                      value={settings.tax ?? ''}
                      onChange={(e) =>
                        setSettings((s) => ({ ...s, tax: parseFloat(e.target.value) || 0 }))
                      }
                    />
                  </div>
                </div>

                <div className="profile-field">
                  <label htmlFor="set-currency">Default Currency</label>
                  <div className="profile-input-wrap">
                    <select
                      id="set-currency"
                      className="inline-control"
                      style={{ width: '100%', padding: '0.74rem 0.95rem', borderRadius: '12px', background: '#f2efe8' }}
                      value={settings.currency || 'INR'}
                      onChange={(e) => setSettings((s) => ({ ...s, currency: e.target.value }))}
                    >
                      <option value="INR">INR (₹)</option>
                      <option value="USD">USD ($)</option>
                    </select>
                  </div>
                </div>

                {feedback && (
                  <p className={`profile-alert profile-alert--${feedback.type}`}>
                    {feedback.text}
                  </p>
                )}

                <button type="submit" className="profile-submit-btn" disabled={saving}>
                  {saving ? 'Saving...' : 'Save Settings'}
                </button>
              </form>
            </div>

            <div className="admin-preview-card">
              <span className="sidebar-kicker">LIVE CONFIGURATION</span>
              <h3 style={{ margin: '0.2rem 0 1rem', color: '#ffffff', fontSize: '1.2rem' }}>
                Active System Summary
              </h3>
              <div className="admin-preview-row">
                <span>Gym Name</span>
                <strong>{settings.gymName || '—'}</strong>
              </div>
              <div className="admin-preview-row">
                <span>Tax Rate</span>
                <strong>{settings.tax ?? 0}%</strong>
              </div>
              <div className="admin-preview-row">
                <span>Currency</span>
                <strong>{settings.currency || 'INR'}</strong>
              </div>
              <div className="admin-preview-row">
                <span>Support Email</span>
                <strong>vickysv1610@gmail.com</strong>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Settings;
