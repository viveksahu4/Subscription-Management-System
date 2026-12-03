import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import AuthLayout from './AuthLayout';
import './Auth.css';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    // Dummy implementation - professional reset link system would call backend
    setTimeout(() => {
      setMessage('If an account exists with this email, a reset link would be sent. (Dummy flow - backend not implemented)');
      setLoading(false);
    }, 1000);
  };

  return (
    <AuthLayout
      mode="forgot"
      title="Reset Password"
      subtitle="Enter your registered email to receive a reset link"
    >
      <form className="auth-form" onSubmit={handleSubmit}>
        <div className="auth-field">
          <label htmlFor="forgot-email">Email</label>
          <div className="auth-input-wrap">
            <input
              id="forgot-email"
              type="email"
              placeholder="example@gmail.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoFocus
            />
          </div>
        </div>

        {message && <p className="auth-alert auth-alert--success">{message}</p>}

        <button type="submit" className="auth-submit-btn" disabled={loading}>
          {loading ? 'Sending...' : 'Send Reset Link'}
        </button>

        <Link to="/login" className="auth-outline-btn">
          Back to Login
        </Link>
      </form>

      <p className="auth-bottom-note">
        Remembered your password? <Link to="/login">Login here</Link>
      </p>
    </AuthLayout>
  );
};

export default ForgotPassword;
