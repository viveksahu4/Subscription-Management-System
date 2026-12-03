import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import '../pages/InfoPage.css';

const SIDEBAR_LINKS = [
  { to: '/classes', label: 'All Classes' },
  { to: '/diet', label: 'Diet Counseling' },
  { to: '/workout', label: 'Workout & Coaching' },
  { to: '/nutrition', label: 'Nutrition System' },
  { to: '/calculators', label: 'Fitness Calculators' },
  { to: '/spa', label: 'Luxury Spa & Steam' },
  { to: '/swimming', label: 'Swimming Pool' },
];

const ServicePageLayout = ({
  eyebrow = 'THE CSTECH GYM',
  title,
  subtitle,
  highlights = [],
  ctaTitle = 'Ready to get started?',
  ctaText,
  children,
}) => {
  const { pathname } = useLocation();

  return (
    <div className="service-page">
      {/* Hero */}
      <section className="service-hero">
        <div className="service-hero-inner">
          <span className="service-eyebrow">{eyebrow}</span>
          <h1>{title}</h1>
          <p>{subtitle}</p>
          {highlights.length > 0 && (
            <div className="service-hero-pills">
              {highlights.map((item) => (
                <div key={item.label} className="service-pill">
                  <strong>{item.value}</strong>
                  <span>{item.label}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Main 2-column content */}
      <section className="service-body">
        <div className="service-layout">
          <div className="service-main">
            {children}

            {ctaText && (
              <div className="service-cta-box">
                <div>
                  <span className="service-cta-kicker">MEMBERSHIP &amp; BOOKING</span>
                  <h3>{ctaTitle}</h3>
                  <p>{ctaText}</p>
                </div>
                <div className="service-cta-actions">
                  <Link to="/register" className="service-btn-primary">Join Now</Link>
                  <Link to="/contact" className="service-btn-outline">Talk to Us</Link>
                </div>
              </div>
            )}
          </div>

          <aside className="service-sidebar">
            <div className="sidebar-card">
              <h4>Explore Programs</h4>
              <ul className="sidebar-nav-list">
                {SIDEBAR_LINKS.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className={pathname === item.to ? 'is-active' : ''}
                    >
                      <span>{item.label}</span>
                      <span aria-hidden="true">→</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="sidebar-card sidebar-card--dark">
              <span className="sidebar-kicker">VISIT OUR CLUB</span>
              <h4>The CStech Gym</h4>
              <p className="sidebar-meta">LPU Unimall, GT Road, Phagwara, Punjab - 144411</p>
              <div className="sidebar-contact-lines">
                <a href="tel:8966977389">8966977389 / 9981068683</a>
                <a href="mailto:vickysv1610@gmail.com">vickysv1610@gmail.com</a>
                <span>Open Daily: 5:30 AM – 10:30 PM</span>
              </div>
              <Link to="/contact" className="sidebar-cta-btn">
                Book Free Visit
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
};

export default ServicePageLayout;
