import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => (
  <footer className="footer">
    <div className="footer-glow" aria-hidden="true" />
    <div className="footer-content">
      {/* Brand & Overview */}
      <div className="footer-col footer-brand-col">
        <Link to="/" className="footer-brand">
          <span className="footer-brand-main">CStech</span>
          <span className="footer-brand-sub">GYM</span>
        </Link>
        <p className="footer-desc">
          Phagwara&apos;s multi-specialty fitness club since 2006 — uniting strength training,
          group studios, certified diet counseling, luxury spa recovery, and swimming under one roof.
        </p>
        <div className="footer-hours-pill">
          <span className="hours-dot" aria-hidden="true" />
          <span>Open Daily • 5:30 AM – 10:30 PM</span>
        </div>
      </div>

      {/* About Links */}
      <div className="footer-col">
        <h4>About Us</h4>
        <ul className="footer-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/about">The CStech Gym</Link></li>
          <li><Link to="/about#vision">Vision &amp; Mission</Link></li>
          <li><Link to="/contact">Contact Us</Link></li>
        </ul>
      </div>

      {/* Programs */}
      <div className="footer-col">
        <h4>Programs</h4>
        <ul className="footer-links">
          <li><Link to="/classes">Classes</Link></li>
          <li><Link to="/diet">Diet Counseling</Link></li>
          <li><Link to="/workout">Workout</Link></li>
          <li><Link to="/nutrition">Nutrition</Link></li>
          <li><Link to="/calculators">Fitness Calculators</Link></li>
          <li><Link to="/spa">Spa &amp; Steam</Link></li>
          <li><Link to="/swimming">Swimming</Link></li>
        </ul>
      </div>

      {/* Contact */}
      <div className="footer-col">
        <h4>Visit &amp; Contact</h4>
        <div className="footer-contact-list">
          <div className="footer-contact-item">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" stroke="currentColor" strokeWidth="2" />
              <circle cx="12" cy="10" r="3" stroke="currentColor" strokeWidth="2" />
            </svg>
            <span>Lovely Professional University (UNIMALL), GT Road, Phagwara, Punjab - 144411</span>
          </div>

          <div className="footer-contact-item">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span>
              <a href="tel:8966977389">8966977389</a>, <a href="tel:9981068683">9981068683</a>
            </span>
          </div>

          <div className="footer-contact-item">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <rect x="2" y="4" width="20" height="16" rx="2" stroke="currentColor" strokeWidth="2" />
              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
            <a href="mailto:vickysv1610@gmail.com">vickysv1610@gmail.com</a>
          </div>
        </div>

        <Link to="/contact#map" className="footer-map-btn">
          <span>Find us on the map</span>
          <span aria-hidden="true">→</span>
        </Link>
      </div>
    </div>

    <div className="footer-bottom">
      <div className="footer-bottom-inner">
        <p>&copy; {new Date().getFullYear()} The CStech Gym. All rights reserved.</p>
        <p className="footer-bottom-meta">Phagwara, Punjab • Est. 2006</p>
      </div>
    </div>
  </footer>
);

export default Footer;
