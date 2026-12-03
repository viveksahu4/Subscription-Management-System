import React from 'react';
import './PageTransitionOverlay.css';

const DumbbellLogo = () => (
  <svg
    className="pto-dumbbell"
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    {/* Left plates */}
    <rect x="8" y="21" width="5" height="22" rx="2" fill="currentColor" />
    <rect x="14.5" y="16" width="6" height="32" rx="2.5" fill="currentColor" />
    {/* Center bar */}
    <rect x="20.5" y="29" width="23" height="6" rx="2" fill="currentColor" />
    {/* Right plates */}
    <rect x="43.5" y="16" width="6" height="32" rx="2.5" fill="currentColor" />
    <rect x="51" y="21" width="5" height="22" rx="2" fill="currentColor" />
  </svg>
);

const PageTransitionOverlay = ({ phase }) => {
  if (phase === 'idle') return null;

  return (
    <div
      className={`page-transition-overlay ${phase === 'exiting' ? 'is-exiting' : 'is-entering'}`}
      role="status"
      aria-live="polite"
      aria-label="Loading page"
    >
      <div className="pto-progress-bar" />
      <div className="pto-center-card">
        <div className="pto-ring-wrap">
          <svg className="pto-ring" viewBox="0 0 80 80" aria-hidden="true">
            <circle className="pto-ring-track" cx="40" cy="40" r="34" />
            <circle className="pto-ring-fill" cx="40" cy="40" r="34" />
          </svg>
          <DumbbellLogo />
        </div>
        <div className="pto-brand">
          <span className="pto-brand-name">CStech</span>
          <span className="pto-brand-tag">GYM</span>
        </div>
      </div>
    </div>
  );
};

export default PageTransitionOverlay;
