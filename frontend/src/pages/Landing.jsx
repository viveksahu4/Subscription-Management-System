import React from 'react';
import { Link } from 'react-router-dom';
import './Landing.css';

const SERVICES = [
  {
    to: '/classes',
    tag: '10+ Programs',
    title: 'Group & Studio Classes',
    desc: 'CrossFit, Zumba, Spinning, Power Yoga, Bhangra, Aerobics, and Strength sessions led by certified coaches.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M6.5 6.5h11M6.5 17.5h11M4 9v6M20 9v6M9 4v16M15 4v16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    to: '/diet',
    tag: '1-on-1 Guidance',
    title: 'Diet Counseling',
    desc: 'Practical, whole-food nutrition coaching tailored for fat loss, muscle gain, sports stamina, and daily energy.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 21c4.97 0 9-4.03 9-9s-4.03-9-9-9-9 4.03-9 9 4.03 9 9 9Z" stroke="currentColor" strokeWidth="2" />
        <path d="M12 7v5l3 3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    to: '/workout',
    tag: 'Structured Training',
    title: 'Workout & Coaching',
    desc: 'Progressive compound training and personal guidance built to master form, build core stability, and prevent injury.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    to: '/calculators',
    tag: 'Free Tools',
    title: 'Fitness Calculators',
    desc: 'Check your Daily Calories, BMI, Body Fat estimate, Calories Burned, and 1-Rep Max in seconds.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="4" y="2" width="16" height="20" rx="2" stroke="currentColor" strokeWidth="2" />
        <path d="M8 6h8M8 10h2M14 10h2M8 14h2M14 14h2M8 18h8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    to: '/spa',
    tag: 'Recovery',
    title: 'Luxury Spa & Steam',
    desc: 'Unwind after intense sessions with aromatic steam rooms, saunas, and soothing recovery massages.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 3c2.5 3.5 5 6.2 5 9.5a5 5 0 1 1-10 0C7 9.2 9.5 6.5 12 3Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    to: '/swimming',
    tag: 'Aquatic Cardio',
    title: 'Swimming Pool',
    desc: 'Low-impact, full-body endurance training in a clean temperature-balanced pool suitable for all ages.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M2 16c1.5 1 3 1 4.5 0s3-1 4.5 0 3 1 4.5 0 3-1 4.5 0M2 20c1.5 1 3 1 4.5 0s3-1 4.5 0 3 1 4.5 0 3-1 4.5 0" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <circle cx="15" cy="7" r="2" stroke="currentColor" strokeWidth="2" />
        <path d="m7 12 4-3 4 2 3-1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

const BELIEFS = [
  { num: '01', title: 'Strength builds character', text: 'Consistent resistance training sharpens focus and resilience inside and outside the gym.' },
  { num: '02', title: 'Inspiration drives action', text: 'Supportive group classes and attentive coaches keep momentum high on tough days.' },
  { num: '03', title: 'Fitness is a lifestyle', text: 'Sustainable habits beat crash routines — combining movement, nutrition, and recovery.' },
  { num: '04', title: 'Training transforms lives', text: 'Better posture, higher energy, and genuine self-confidence from the inside out.' },
];

const TRUST_VOICES = [
  {
    quote: 'Clean equipment, zero crowd chaos, and trainers who actually correct your form instead of ignoring beginners.',
    name: 'Aarav Sharma',
    role: 'Member • CrossFit & Strength',
  },
  {
    quote: 'Having diet counseling, Zumba, and the spa under one roof made staying consistent effortless for my schedule.',
    name: 'Simran Kaur',
    role: 'Member • Zumba & Nutrition',
  },
  {
    quote: 'Transparent online subscription management and flexible morning hours make CStech Gym stand out in Phagwara.',
    name: 'Rohan Verma',
    role: 'Member • Yearly Plan',
  },
];

const Landing = () => (
  <div className="landing-page">
    {/* Hero */}
    <section className="landing-hero">
      <div className="landing-hero-bg" aria-hidden="true" />
      <div className="landing-hero-scrim" aria-hidden="true" />

      <div className="landing-hero-inner">
        <div className="landing-hero-copy">
          <span className="landing-eyebrow">EST. 2006 • PHAGWARA, PUNJAB</span>
          <h1>It&apos;s Not Just Fitness, It&apos;s A Lifestyle</h1>
          <p className="landing-hero-sub">
            Phagwara&apos;s multi-specialty fitness destination combining high-performance gym training,
            certified nutrition counseling, luxury spa recovery, and swimming — all under one roof.
          </p>

          <div className="landing-hero-actions">
            <Link to="/register" className="landing-btn-primary">
              Start Your Membership
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
            <Link to="/classes" className="landing-btn-ghost">
              Explore Classes
            </Link>
          </div>
        </div>

        <div className="landing-hero-stats">
          <div className="hero-metric">
            <strong>18+ Years</strong>
            <span>Trusted in Phagwara</span>
          </div>
          <div className="hero-metric">
            <strong>10+ Programs</strong>
            <span>HIIT, Yoga, Dance &amp; Lifting</span>
          </div>
          <div className="hero-metric">
            <strong>5:30 AM – 10:30 PM</strong>
            <span>Open Daily Schedule</span>
          </div>
          <div className="hero-metric">
            <strong>All-in-One</strong>
            <span>Gym • Diet • Spa • Pool</span>
          </div>
        </div>
      </div>
    </section>

    {/* Facilities & Services */}
    <section className="landing-section">
      <div className="landing-container">
        <div className="landing-section-head">
          <span className="section-kicker">EVERYTHING UNDER ONE ROOF</span>
          <h2>Facilities Built For Real Results</h2>
          <p>
            Whether you are taking your first fitness step or training for peak performance, explore programs
            engineered around your goals.
          </p>
        </div>

        <div className="landing-services-grid">
          {SERVICES.map((item) => (
            <Link key={item.to} to={item.to} className="landing-service-card">
              <div className="service-card-top">
                <span className="service-icon-box">{item.icon}</span>
                <span className="service-tag">{item.tag}</span>
              </div>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
              <span className="service-card-link">
                Learn more
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>

    {/* About & Trust Philosophy */}
    <section className="landing-section landing-section--alt">
      <div className="landing-container">
        <div className="landing-story-grid">
          <div className="landing-story-main">
            <span className="section-kicker">WHY THE CSTECH GYM</span>
            <h2>Trusted Coaching, Transparent Memberships</h2>
            <p className="story-lead">
              Founded in 2006 at LPU Unimall, Phagwara, The CStech Gym was built to give every member
              a clean, motivating, science-backed space to build strength and confidence.
            </p>
            <p className="story-body">
              From personalized workout tracking and online subscription plans to 1-on-1 diet counseling,
              we focus on measurable progress — without gimmicks or hidden fees.
            </p>

            <div className="story-contact-strip">
              <div>
                <small>Talk to Our Team</small>
                <strong>8966977389 &nbsp;|&nbsp; 9981068683</strong>
              </div>
              <Link to="/about" className="story-about-link">
                Read Our Story →
              </Link>
            </div>
          </div>

          <div className="landing-beliefs-grid">
            {BELIEFS.map((b) => (
              <div key={b.num} className="belief-card">
                <span className="belief-num">{b.num}</span>
                <h3>{b.title}</h3>
                <p>{b.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>

    {/* Member Trust Voices */}
    <section className="landing-section">
      <div className="landing-container">
        <div className="landing-section-head">
          <span className="section-kicker">COMMUNITY TRUST</span>
          <h2>Why Members Stay With Us</h2>
        </div>

        <div className="landing-trust-grid">
          {TRUST_VOICES.map((item) => (
            <article key={item.name} className="trust-card">
              <div className="trust-stars" aria-label="5 out of 5 stars">★★★★★</div>
              <p className="trust-quote">&ldquo;{item.quote}&rdquo;</p>
              <div className="trust-author">
                <strong>{item.name}</strong>
                <span>{item.role}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>

    {/* Bottom Conversion CTA */}
    <section className="landing-cta-wrap">
      <div className="landing-container">
        <div className="landing-cta-banner">
          <div>
            <span className="cta-kicker">READY TO START?</span>
            <h2>Manage Your Gym Subscription Online</h2>
            <p>
              Create your account in under a minute, choose Monthly, Quarterly, or Yearly plans,
              and track your fitness journey from anywhere.
            </p>
          </div>
          <div className="cta-actions">
            <Link to="/register" className="landing-btn-primary">Register Now</Link>
            <Link to="/login" className="landing-btn-outline-light">Member Login</Link>
          </div>
        </div>
      </div>
    </section>
  </div>
);

export default Landing;
