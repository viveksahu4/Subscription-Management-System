import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { getInitials } from '../../utils/format';
import { EyeIcon } from '../auth/AuthLayout';
import api from '../../utils/api';
import './Dashboard.css';

const Profile = () => {
  const { user, refreshUser } = useAuth();
  const [name, setName] = useState(user?.name || '');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [nameFeedback, setNameFeedback] = useState(null);
  const [pwFeedback, setPwFeedback] = useState(null);
  const [savingName, setSavingName] = useState(false);
  const [savingPw, setSavingPw] = useState(false);

  useEffect(() => {
    if (user?.name) setName(user.name);
  }, [user?.name]);

  const handleProfileUpdate = (e) => {
    e.preventDefault();
    setSavingName(true);
    setNameFeedback(null);
    api.put('/users/profile/me', { name: name.trim() })
      .then(() => {
        refreshUser();
        setNameFeedback({ type: 'success', text: 'Your name has been updated.' });
      })
      .catch((err) =>
        setNameFeedback({
          type: 'error',
          text: err.response?.data?.message || 'Could not update profile.',
        })
      )
      .finally(() => setSavingName(false));
  };

  const handlePasswordChange = (e) => {
    e.preventDefault();
    setPwFeedback(null);
    if (newPassword !== confirmPassword) {
      setPwFeedback({ type: 'error', text: 'New passwords do not match.' });
      return;
    }
    setSavingPw(true);
    api.put('/users/profile/me', { currentPassword, newPassword })
      .then(() => {
        setPwFeedback({ type: 'success', text: 'Password updated successfully.' });
        setCurrentPassword('');
        setNewPassword('');
        setConfirmPassword('');
      })
      .catch((err) =>
        setPwFeedback({
          type: 'error',
          text: err.response?.data?.message || 'Password update failed.',
        })
      )
      .finally(() => setSavingPw(false));
  };

  return (
    <div className="portal-page">
      <div className="portal-container">
        {/* Profile Header */}
        <section className="profile-header-card">
          <div className="profile-identity">
            <div className="member-avatar-lg" aria-hidden="true">
              {getInitials(user?.name)}
            </div>
            <div>
              <span className="profile-role-pill">{user?.role || 'member'} Account</span>
              <h1 style={{ margin: '0 0 0.2rem', color: '#ffffff', textTransform: 'capitalize' }}>
                {user?.name || 'Member'}
              </h1>
              <p style={{ margin: 0, color: 'rgba(251, 250, 247, 0.78)', fontSize: '0.9rem' }}>
                {user?.email}
              </p>
            </div>
          </div>

          <div className="member-welcome-actions">
            <Link to="/dashboard" className="portal-btn-ghost">
              ← Back to Dashboard
            </Link>
            <Link to="/subscriptions" className="portal-btn-primary">
              My Subscriptions
            </Link>
          </div>
        </section>

        {/* Two-column Settings Grid */}
        <div className="profile-grid">
          <div className="profile-card">
            <h2>Personal Details</h2>
            <p className="profile-card-sub">Keep your display name and account info up to date.</p>

            <form className="profile-form" onSubmit={handleProfileUpdate}>
              <div className="profile-field">
                <label htmlFor="profile-email">Email Address</label>
                <div className="profile-input-wrap">
                  <input id="profile-email" type="email" value={user?.email || ''} disabled />
                </div>
              </div>

              <div className="profile-field">
                <label htmlFor="profile-name">Full Name</label>
                <div className="profile-input-wrap">
                  <input
                    id="profile-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>
              </div>

              {nameFeedback && (
                <p className={`profile-alert profile-alert--${nameFeedback.type}`}>
                  {nameFeedback.text}
                </p>
              )}

              <button type="submit" className="profile-submit-btn" disabled={savingName}>
                {savingName ? 'Saving...' : 'Save Changes'}
              </button>
            </form>
          </div>

          <div className="profile-card">
            <h2>Account Security</h2>
            <p className="profile-card-sub">Update your password regularly to keep your account safe.</p>

            <form className="profile-form" onSubmit={handlePasswordChange}>
              <div className="profile-field">
                <label htmlFor="pw-current">Current Password</label>
                <div className="profile-input-wrap">
                  <input
                    id="pw-current"
                    type={showCurrent ? 'text' : 'password'}
                    placeholder="Enter current password"
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    required
                  />
                  <button
                    type="button"
                    className="profile-eye-btn"
                    onClick={() => setShowCurrent((prev) => !prev)}
                    aria-label={showCurrent ? 'Hide current password' : 'Show current password'}
                  >
                    <EyeIcon visible={showCurrent} />
                  </button>
                </div>
              </div>

              <div className="profile-field">
                <label htmlFor="pw-new">New Password</label>
                <div className="profile-input-wrap">
                  <input
                    id="pw-new"
                    type={showNew ? 'text' : 'password'}
                    placeholder="Minimum 6 characters"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    minLength={6}
                    required
                  />
                  <button
                    type="button"
                    className="profile-eye-btn"
                    onClick={() => setShowNew((prev) => !prev)}
                    aria-label={showNew ? 'Hide new password' : 'Show new password'}
                  >
                    <EyeIcon visible={showNew} />
                  </button>
                </div>
              </div>

              <div className="profile-field">
                <label htmlFor="pw-confirm">Confirm New Password</label>
                <div className="profile-input-wrap">
                  <input
                    id="pw-confirm"
                    type={showConfirm ? 'text' : 'password'}
                    placeholder="Re-enter new password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                  />
                  <button
                    type="button"
                    className="profile-eye-btn"
                    onClick={() => setShowConfirm((prev) => !prev)}
                    aria-label={showConfirm ? 'Hide confirm password' : 'Show confirm password'}
                  >
                    <EyeIcon visible={showConfirm} />
                  </button>
                </div>
              </div>

              {pwFeedback && (
                <p className={`profile-alert profile-alert--${pwFeedback.type}`}>
                  {pwFeedback.text}
                </p>
              )}

              <button type="submit" className="profile-submit-btn" disabled={savingPw}>
                {savingPw ? 'Updating...' : 'Change Password'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
