import React, { useState, useEffect } from 'react';
import api from '../utils/api';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (window.location.hash === '#map') {
      const el = document.getElementById('map');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await api.post('/contact', formData);
      if (response.data.success) {
        setSent(true);
        setFormData({ name: '', email: '', message: '' });
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to send message. Please try again.');
      console.error('Contact form error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="contact-page">
      <section className="contact-hero">
        <div className="contact-hero-inner">
          <span className="contact-eyebrow">GET IN TOUCH</span>
          <h1>Contact The CStech Gym</h1>
          <p>
            Have questions about memberships, class timings, or personal diet coaching? Reach out
            or drop by our club at LPU Unimall, Phagwara.
          </p>
        </div>
      </section>

      <section className="contact-content">
        <div className="contact-info-card">
          <span className="contact-card-kicker">CLUB DETAILS</span>
          <h2>Visit Or Call Us</h2>
          <p className="contact-lead">
            Our front desk and fitness advisors are available daily to help you pick the right
            training program.
          </p>

          <div className="contact-detail-list">
            <div className="contact-detail-item">
              <span className="contact-icon-box" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" stroke="currentColor" strokeWidth="2" />
                  <circle cx="12" cy="10" r="3" stroke="currentColor" strokeWidth="2" />
                </svg>
              </span>
              <div>
                <strong>Address</strong>
                <span>LPU Unimall, 7P44+855, Phagwara, Punjab - 144411</span>
              </div>
            </div>

            <div className="contact-detail-item">
              <span className="contact-icon-box" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <div>
                <strong>Phone</strong>
                <span>
                  <a href="tel:8966977389">8966977389</a>, <a href="tel:9981068683">9981068683</a>
                </span>
              </div>
            </div>

            <div className="contact-detail-item">
              <span className="contact-icon-box" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <rect x="2" y="4" width="20" height="16" rx="2" stroke="currentColor" strokeWidth="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </span>
              <div>
                <strong>Email</strong>
                <a href="mailto:vickysv1610@gmail.com">vickysv1610@gmail.com</a>
              </div>
            </div>

            <div className="contact-detail-item">
              <span className="contact-icon-box" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
                  <path d="M12 6v6l4 2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </span>
              <div>
                <strong>Opening Hours</strong>
                <span>Monday – Sunday • 5:30 AM – 10:30 PM</span>
              </div>
            </div>
          </div>
        </div>

        <div className="contact-form-card">
          <span className="contact-card-kicker">DIRECT MESSAGE</span>
          <h2>Send Us A Message</h2>
          {sent ? (
            <div className="contact-sent-box">
              <h3>Message Sent!</h3>
              <p>Thank you for reaching out. Our team will get back to you shortly.</p>
              <button
                type="button"
                className="contact-reset-btn"
                onClick={() => setSent(false)}
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form className="contact-form" onSubmit={handleSubmit}>
              {error && <p className="contact-alert-error">{error}</p>}
              <div className="contact-field">
                <label htmlFor="contact-name">Your Name</label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="contact-field">
                <label htmlFor="contact-email">Email Address</label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  placeholder="example@gmail.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="contact-field">
                <label htmlFor="contact-message">Message</label>
                <textarea
                  id="contact-message"
                  rows="4"
                  name="message"
                  placeholder="Tell us about your fitness goal or membership question..."
                  value={formData.message}
                  onChange={handleChange}
                  required
                />
              </div>
              <button type="submit" className="contact-submit-btn" disabled={loading}>
                {loading ? 'Sending Message...' : 'Send Message'}
              </button>
            </form>
          )}
        </div>
      </section>

      <section id="map" className="contact-map-section">
        <div className="contact-map-head">
          <span className="contact-card-kicker">LOCATION</span>
          <h2 className="map-heading">Find Us On The Map</h2>
        </div>

        <div className="map-container">
          <div className="map-info-card">
            <h3>The CStech Gym</h3>
            <p className="map-address">
              LPU Unimall, 7P44+855, Phagwara, Punjab 144411
            </p>
            <div className="map-rating">
              <span className="stars">★★★★☆</span>
              <span className="rating-text">4.3 · 165 reviews</span>
            </div>
            <a
              href="https://www.google.com/maps/dir//LPU+Unimall,+7P44%2B855,+Phagwara,+Punjab+144411"
              target="_blank"
              rel="noopener noreferrer"
              className="map-directions-btn"
            >
              <span>Get Directions</span>
              <span aria-hidden="true">→</span>
            </a>
            <a
              href="https://www.google.com/maps/place/LPU+Unimall,+7P44%2B855,+Phagwara,+Punjab+144411"
              target="_blank"
              rel="noopener noreferrer"
              className="map-view-larger"
            >
              View larger map
            </a>
          </div>
          <div className="map-embed-wrapper">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3488.464943!2d75.7033!3d31.2536!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391a5a5a5a5a5a5a%3A0x0!2zMzHCsDE1JzEzLjAiTiA3NcKwNDInMTEuOSJF!5e0!3m2!1sen!2sin!4v1708000000"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="The CStech Gym Location - LPU Unimall"
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
