import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '../../context/ThemeContext';

export const EyeIcon = ({ visible }) =>
  visible ? (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <line x1="1" y1="1" x2="23" y2="23" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
    </svg>
  ) : (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.9" />
    </svg>
  );

// Public-dir assets live under Vite's base path (e.g. /<repo>/auth-gym-1.jpg).
const asset = (file) => `${import.meta.env.BASE_URL}${file.replace(/^\//, '')}`;

const SLIDES = [
  {
    image: asset('/auth-gym-1.jpg'),
    position: 'center 15%',
    tag: 'Strength & Conditioning',
    quote:
      'Train with purpose every single day. Modern equipment, certified coaches, and plans tailored to your goals.',
  },
  {
    image: asset('/auth-gym-1.jpg'),
    position: '28% 12%',
    tag: 'Personal Coaching & Diet',
    quote:
      'Track your memberships, nutrition counseling, and fitness milestones effortlessly from one member dashboard.',
  },
  {
    image: asset('/auth-gym-1.jpg'),
    position: '72% 12%',
    tag: 'Spa, Pool & Recovery',
    quote:
      'From high-intensity CrossFit and Zumba to recovery spa & swimming — everything you need under one roof.',
  },
];

const AuthLayout = ({ mode = 'login', title, subtitle, children }) => {
  const [slideIndex, setSlideIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const { theme } = useTheme();
  const shellRef = useRef(null);

  useEffect(() => {
    if (paused) return undefined;
    const timer = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [paused]);

  const handlePointerMove = (e) => {
    const el = shellRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    el.style.setProperty('--mx', `${x.toFixed(2)}%`);
    el.style.setProperty('--my', `${y.toFixed(2)}%`);
  };

  const handlePointerLeave = () => {
    const el = shellRef.current;
    if (!el) return;
    el.style.setProperty('--mx', '50%');
    el.style.setProperty('--my', '45%');
  };

  const nextSlide = () => {
    setSlideIndex((prev) => (prev + 1) % SLIDES.length);
  };

  const currentSlide = SLIDES[slideIndex];

  return (
    <section
      className={`auth-shell auth-shell--${theme}`}
      ref={shellRef}
      onMouseMove={handlePointerMove}
      onMouseLeave={handlePointerLeave}
    >
      {/* Dynamic layered athletic backdrop */}
      <div className="auth-bg-stage" aria-hidden="true">
        <div className="auth-bg-photo" />
        <div className="auth-bg-orb auth-bg-orb--crimson" />
        <div className="auth-bg-orb auth-bg-orb--amber" />
        <div className="auth-bg-orb auth-bg-orb--slate" />
        <div className="auth-bg-grid" />
        <div className="auth-bg-spotlight" />
        <div className="auth-bg-rings" />
        <div className="auth-bg-vignette" />
      </div>

      <div className="auth-split-card">
        {/* Left: Form panel */}
        <div className="auth-form-pane">
          <div className="auth-pane-top">
            <Link to="/" className="auth-brand-badge">
              <span className="auth-brand-mark" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M4 5h16L14 12v7l-4-2v-5L4 5z"
                    fill="currentColor"
                  />
                </svg>
              </span>
              <span className="auth-brand-text">
                <strong>CStech Gym</strong>
                <small>Start Now!</small>
              </span>
            </Link>

            {mode !== 'forgot' && (
              <div className="auth-mode-switch" role="tablist" aria-label="Authentication mode">
                <Link
                  to="/login"
                  className={`auth-mode-tab ${mode === 'login' ? 'is-active' : ''}`}
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className={`auth-mode-tab ${mode === 'register' ? 'is-active' : ''}`}
                >
                  Register
                </Link>
              </div>
            )}
          </div>

          <div className="auth-form-body">
            <div className="auth-header">
              <h1>{title}</h1>
              <p className="auth-sub">{subtitle}</p>
            </div>
            {children}
          </div>
        </div>

        {/* Right: Editorial monochrome fitness showcase */}
        <div
          className="auth-visual-pane"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="auth-visual-frame">
            {SLIDES.map((slide, idx) => (
              <div
                key={slide.tag}
                className={`auth-visual-slide ${idx === slideIndex ? 'is-active' : ''}`}
                style={{
                  backgroundImage: `url(${slide.image})`,
                  backgroundPosition: slide.position || 'center top',
                }}
                aria-hidden={idx !== slideIndex}
              />
            ))}

            <div className="auth-visual-scrim" />

            <div className="auth-visual-top">
              <span className="auth-visual-pill">{currentSlide.tag}</span>
            </div>

            <div className="auth-visual-bottom">
              <p className="auth-visual-quote" key={slideIndex}>
                {currentSlide.quote}
              </p>

              <div className="auth-visual-controls">
                <div className="auth-slide-bars" role="tablist" aria-label="Showcase slides">
                  {SLIDES.map((slide, idx) => (
                    <button
                      key={slide.tag}
                      type="button"
                      className={`auth-slide-bar ${idx === slideIndex ? 'is-active' : ''}`}
                      onClick={() => setSlideIndex(idx)}
                      aria-label={`Show slide ${idx + 1}: ${slide.tag}`}
                      aria-selected={idx === slideIndex}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  className="auth-slide-next"
                  onClick={nextSlide}
                  aria-label="Next slide"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path
                      d="M5 12h14M13 6l6 6-6 6"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AuthLayout;
