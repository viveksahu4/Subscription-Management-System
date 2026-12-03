import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import './Navbar.css';

const CLASS_LINKS = [
  { to: '/classes/aerobics', label: 'Aerobics' },
  { to: '/classes/bhangra', label: 'Bhangra' },
  { to: '/classes/body-sculpting', label: 'Body Sculpting' },
  { to: '/classes/cardio', label: 'Cardio' },
  { to: '/classes/crossfit', label: 'CrossFit' },
  { to: '/classes/fitness-studio', label: 'Fitness Studio' },
  { to: '/classes/power-yoga', label: 'Power Yoga' },
  { to: '/classes/spinning', label: 'Spinning' },
  { to: '/classes/strength', label: 'Strength' },
  { to: '/classes/zumba', label: 'Zumba' },
];

const ChevronIcon = ({ open }) => (
  <svg
    className={`nav-chevron ${open ? 'rotated' : ''}`}
    width="12"
    height="12"
    viewBox="0 0 12 12"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M2.5 4.5L6 8L9.5 4.5"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const SunIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2" />
    <path
      d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
);

const MoonIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79z"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const ThemeSwitch = ({ theme, setTheme, showLabel = false }) => (
  <div className="nav-theme-toggle" role="group" aria-label="Color theme">
    <button
      type="button"
      className={`nav-theme-btn ${theme === 'light' ? 'is-active' : ''}`}
      onClick={() => setTheme('light')}
      aria-label="Switch to light mode"
      aria-pressed={theme === 'light'}
      title="Light mode"
    >
      <SunIcon />
      {showLabel && <span>Light</span>}
    </button>
    <button
      type="button"
      className={`nav-theme-btn ${theme === 'dark' ? 'is-active' : ''}`}
      onClick={() => setTheme('dark')}
      aria-label="Switch to dark mode"
      aria-pressed={theme === 'dark'}
      title="Dark mode"
    >
      <MoonIcon />
      {showLabel && <span>Dark</span>}
    </button>
  </div>
);

const Navbar = () => {
  const { user, logout } = useAuth();
  const { theme, setTheme } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const navRef = useRef(null);

  const [dropdown, setDropdown] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileAccordion, setMobileAccordion] = useState(null);
  const [scrolled, setScrolled] = useState(false);

  const handleLogout = () => {
    setDropdown(null);
    setMobileOpen(false);
    logout();
    navigate('/');
  };

  const isActive = (path) => location.pathname === path;

  // Close menus on route change
  useEffect(() => {
    setDropdown(null);
    setMobileOpen(false);
    setMobileAccordion(null);
  }, [location.pathname, location.hash]);

  // Sticky scroll elevation
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close on outside click or Escape key
  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setDropdown(null);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setDropdown(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  // Prevent background scroll when mobile menu is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const toggleDesktopDropdown = (key) => {
    setDropdown((prev) => (prev === key ? null : key));
  };

  const toggleMobileAccordion = (key) => {
    setMobileAccordion((prev) => (prev === key ? null : key));
  };

  const memberLinks = user?.role === 'admin'
    ? [
        { to: '/admin', label: 'Dashboard' },
        { to: '/admin/users', label: 'Manage Users' },
        { to: '/admin/subscriptions', label: 'Manage Subscriptions' },
        { to: '/admin/reports', label: 'Reports' },
        { to: '/admin/settings', label: 'Settings' },
      ]
    : [
        { to: '/dashboard', label: 'Dashboard' },
        { to: '/subscriptions', label: 'My Subscriptions' },
        { to: '/purchase', label: 'Purchase' },
        { to: '/reports', label: 'Reports' },
        { to: '/profile', label: 'Profile' },
      ];

  return (
    <header className="site-header" ref={navRef}>
      {/* Top contact bar */}
      <div className="top-bar">
        <div className="top-bar-content">
          <div className="top-bar-left">
            <span className="top-bar-item">
              <svg className="top-bar-svg" width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <a href="tel:8966977389">8966977389</a>
              <span className="top-bar-sep">,</span>
              <a href="tel:9981068683">9981068683</a>
            </span>
            <a href="mailto:vickysv1610@gmail.com" className="top-bar-item top-bar-link">
              <svg className="top-bar-svg" width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <rect x="2" y="4" width="20" height="16" rx="2" stroke="currentColor" strokeWidth="2"/>
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              vickysv1610@gmail.com
            </a>
          </div>
          <div className="top-bar-right">
            <span className="top-bar-badge">Open Daily • 5:30 AM – 10:30 PM</span>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`} aria-label="Primary navigation">
        <div className="nav-content">
          <Link to="/" className="nav-brand">
            <span className="brand-main">CStech</span>
            <span className="brand-sub">GYM</span>
          </Link>

          {/* Desktop navigation */}
          <div className="nav-links">
            <Link to="/" className={`nav-link ${isActive('/') ? 'active' : ''}`}>
              HOME
            </Link>

            <div
              className={`nav-dropdown ${dropdown === 'about' ? 'is-open' : ''}`}
              onMouseEnter={() => setDropdown('about')}
              onMouseLeave={() => setDropdown(null)}
            >
              <div className="nav-dropdown-trigger">
                <Link
                  to="/about"
                  className={`nav-link ${location.pathname.startsWith('/about') ? 'active' : ''}`}
                >
                  ABOUT US
                </Link>
                <button
                  type="button"
                  className="nav-caret-btn"
                  aria-label="Toggle About Us menu"
                  aria-expanded={dropdown === 'about'}
                  onClick={() => toggleDesktopDropdown('about')}
                >
                  <ChevronIcon open={dropdown === 'about'} />
                </button>
              </div>
              <div className="dropdown-menu">
                <Link to="/about">The CStech Gym</Link>
                <Link to="/about#vision">Vision & Mission</Link>
              </div>
            </div>

            <div
              className={`nav-dropdown ${dropdown === 'classes' ? 'is-open' : ''}`}
              onMouseEnter={() => setDropdown('classes')}
              onMouseLeave={() => setDropdown(null)}
            >
              <div className="nav-dropdown-trigger">
                <Link
                  to="/classes"
                  className={`nav-link ${location.pathname.startsWith('/classes') ? 'active' : ''}`}
                >
                  CLASSES
                </Link>
                <button
                  type="button"
                  className="nav-caret-btn"
                  aria-label="Toggle Classes menu"
                  aria-expanded={dropdown === 'classes'}
                  onClick={() => toggleDesktopDropdown('classes')}
                >
                  <ChevronIcon open={dropdown === 'classes'} />
                </button>
              </div>
              <div className="dropdown-menu dropdown-menu--grid">
                {CLASS_LINKS.map((item) => (
                  <Link key={item.to} to={item.to}>{item.label}</Link>
                ))}
              </div>
            </div>

            <Link to="/diet" className={`nav-link ${isActive('/diet') ? 'active' : ''}`}>
              DIET COUNSELING
            </Link>

            <div
              className={`nav-dropdown ${dropdown === 'fitness' ? 'is-open' : ''}`}
              onMouseEnter={() => setDropdown('fitness')}
              onMouseLeave={() => setDropdown(null)}
            >
              <div className="nav-dropdown-trigger">
                <Link
                  to="/workout"
                  className={`nav-link ${
                    location.pathname.startsWith('/workout') ||
                    location.pathname.startsWith('/nutrition') ||
                    location.pathname.startsWith('/calculators')
                      ? 'active'
                      : ''
                  }`}
                >
                  HEALTH & FITNESS
                </Link>
                <button
                  type="button"
                  className="nav-caret-btn"
                  aria-label="Toggle Health and Fitness menu"
                  aria-expanded={dropdown === 'fitness'}
                  onClick={() => toggleDesktopDropdown('fitness')}
                >
                  <ChevronIcon open={dropdown === 'fitness'} />
                </button>
              </div>
              <div className="dropdown-menu">
                <Link to="/workout">Workout</Link>
                <Link to="/nutrition">Nutrition</Link>
                <Link to="/calculators">Fitness Calculators</Link>
              </div>
            </div>

            <Link to="/spa" className={`nav-link ${isActive('/spa') ? 'active' : ''}`}>
              SPA
            </Link>
            <Link to="/swimming" className={`nav-link ${isActive('/swimming') ? 'active' : ''}`}>
              SWIMMING
            </Link>
            <Link to="/contact" className={`nav-link ${isActive('/contact') ? 'active' : ''}`}>
              CONTACT US
            </Link>

            <div className="nav-actions">
              <ThemeSwitch theme={theme} setTheme={setTheme} />
              {user ? (
                <div
                  className={`nav-dropdown ${dropdown === 'member' ? 'is-open' : ''}`}
                  onMouseEnter={() => setDropdown('member')}
                  onMouseLeave={() => setDropdown(null)}
                >
                  <button
                    type="button"
                    className="nav-member-btn"
                    aria-expanded={dropdown === 'member'}
                    onClick={() => toggleDesktopDropdown('member')}
                  >
                    <span>MEMBER AREA</span>
                    <ChevronIcon open={dropdown === 'member'} />
                  </button>
                  <div className="dropdown-menu dropdown-menu--right">
                    {memberLinks.map((item) => (
                      <Link key={item.to} to={item.to}>{item.label}</Link>
                    ))}
                    <div className="dropdown-divider" />
                    <button type="button" onClick={handleLogout} className="dropdown-logout">
                      Logout
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <Link to="/login" className="nav-login">LOGIN</Link>
                  <Link to="/register" className="nav-register">REGISTER</Link>
                </>
              )}
            </div>
          </div>

          {/* Mobile / Tablet theme switch + animated hamburger toggle */}
          <div className="nav-mobile-right">
            <ThemeSwitch theme={theme} setTheme={setTheme} />
            <button
              type="button"
              className={`nav-toggle ${mobileOpen ? 'is-active' : ''}`}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              onClick={() => setMobileOpen((prev) => !prev)}
            >
              <span className="nav-toggle-bar" />
              <span className="nav-toggle-bar" />
              <span className="nav-toggle-bar" />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile backdrop & animated slide drawer */}
      <div
        className={`mobile-backdrop ${mobileOpen ? 'is-open' : ''}`}
        onClick={() => setMobileOpen(false)}
        aria-hidden="true"
      />
      <aside
        id="mobile-nav-drawer"
        className={`mobile-drawer ${mobileOpen ? 'is-open' : ''}`}
        aria-hidden={!mobileOpen}
      >
        <div className="mobile-drawer-inner">
          <Link to="/" className={`mobile-link ${isActive('/') ? 'active' : ''}`}>
            HOME
          </Link>

          {/* About accordion */}
          <div className={`mobile-accordion ${mobileAccordion === 'about' ? 'is-open' : ''}`}>
            <div className="mobile-accordion-header">
              <Link
                to="/about"
                className={`mobile-link ${location.pathname.startsWith('/about') ? 'active' : ''}`}
              >
                ABOUT US
              </Link>
              <button
                type="button"
                className="mobile-accordion-toggle"
                aria-label="Toggle About Us submenu"
                aria-expanded={mobileAccordion === 'about'}
                onClick={() => toggleMobileAccordion('about')}
              >
                <ChevronIcon open={mobileAccordion === 'about'} />
              </button>
            </div>
            <div className="mobile-accordion-panel">
              <div className="mobile-accordion-body">
                <Link to="/about">The CStech Gym</Link>
                <Link to="/about#vision">Vision & Mission</Link>
              </div>
            </div>
          </div>

          {/* Classes accordion */}
          <div className={`mobile-accordion ${mobileAccordion === 'classes' ? 'is-open' : ''}`}>
            <div className="mobile-accordion-header">
              <Link
                to="/classes"
                className={`mobile-link ${location.pathname.startsWith('/classes') ? 'active' : ''}`}
              >
                CLASSES
              </Link>
              <button
                type="button"
                className="mobile-accordion-toggle"
                aria-label="Toggle Classes submenu"
                aria-expanded={mobileAccordion === 'classes'}
                onClick={() => toggleMobileAccordion('classes')}
              >
                <ChevronIcon open={mobileAccordion === 'classes'} />
              </button>
            </div>
            <div className="mobile-accordion-panel">
              <div className="mobile-accordion-body">
                {CLASS_LINKS.map((item) => (
                  <Link key={item.to} to={item.to}>{item.label}</Link>
                ))}
              </div>
            </div>
          </div>

          <Link to="/diet" className={`mobile-link ${isActive('/diet') ? 'active' : ''}`}>
            DIET COUNSELING
          </Link>

          {/* Health & Fitness accordion */}
          <div className={`mobile-accordion ${mobileAccordion === 'fitness' ? 'is-open' : ''}`}>
            <div className="mobile-accordion-header">
              <Link
                to="/workout"
                className={`mobile-link ${
                  location.pathname.startsWith('/workout') ||
                  location.pathname.startsWith('/nutrition') ||
                  location.pathname.startsWith('/calculators')
                    ? 'active'
                    : ''
                }`}
              >
                HEALTH & FITNESS
              </Link>
              <button
                type="button"
                className="mobile-accordion-toggle"
                aria-label="Toggle Health and Fitness submenu"
                aria-expanded={mobileAccordion === 'fitness'}
                onClick={() => toggleMobileAccordion('fitness')}
              >
                <ChevronIcon open={mobileAccordion === 'fitness'} />
              </button>
            </div>
            <div className="mobile-accordion-panel">
              <div className="mobile-accordion-body">
                <Link to="/workout">Workout</Link>
                <Link to="/nutrition">Nutrition</Link>
                <Link to="/calculators">Fitness Calculators</Link>
              </div>
            </div>
          </div>

          <Link to="/spa" className={`mobile-link ${isActive('/spa') ? 'active' : ''}`}>
            SPA
          </Link>
          <Link to="/swimming" className={`mobile-link ${isActive('/swimming') ? 'active' : ''}`}>
            SWIMMING
          </Link>
          <Link to="/contact" className={`mobile-link ${isActive('/contact') ? 'active' : ''}`}>
            CONTACT US
          </Link>

          <div className="mobile-auth-section">
            {user ? (
              <div className={`mobile-accordion ${mobileAccordion === 'member' ? 'is-open' : ''}`}>
                <div className="mobile-accordion-header">
                  <button
                    type="button"
                    className="mobile-member-trigger"
                    aria-expanded={mobileAccordion === 'member'}
                    onClick={() => toggleMobileAccordion('member')}
                  >
                    <span>MEMBER AREA</span>
                    <ChevronIcon open={mobileAccordion === 'member'} />
                  </button>
                </div>
                <div className="mobile-accordion-panel">
                  <div className="mobile-accordion-body">
                    {memberLinks.map((item) => (
                      <Link key={item.to} to={item.to}>{item.label}</Link>
                    ))}
                    <button type="button" onClick={handleLogout} className="mobile-logout-btn">
                      Logout
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="mobile-auth-buttons">
                <Link to="/login" className="mobile-btn-login">LOGIN</Link>
                <Link to="/register" className="mobile-btn-register">REGISTER</Link>
              </div>
            )}
          </div>

          <div className="mobile-theme-row">
            <span>Appearance</span>
            <ThemeSwitch theme={theme} setTheme={setTheme} showLabel />
          </div>

          <div className="mobile-contact-info">
            <a href="tel:8966977389">8966977389 / 9981068683</a>
            <a href="mailto:vickysv1610@gmail.com">vickysv1610@gmail.com</a>
          </div>
        </div>
      </aside>
    </header>
  );
};

export default Navbar;
