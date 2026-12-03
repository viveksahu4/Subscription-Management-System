import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import './Classes.css';

const CLASSES = [
  {
    slug: 'aerobics',
    title: 'Aerobics',
    category: 'Cardio & Dance',
    level: 'All Levels',
    duration: '45 min',
    calories: '400–550 kcal',
    schedule: 'Mon–Sat',
    tagline: 'Rhythmic full-body cardio and stretching to boost stamina, coordination, and heart health.',
    popular: false,
    image: 'https://www.latitudeonegym.com/wp-content/uploads/2015/12/Aerobics-Classes.jpeg',
  },
  {
    slug: 'bhangra',
    title: 'Bhangra',
    category: 'Cardio & Dance',
    level: 'Beginner Friendly',
    duration: '50 min',
    calories: '500–650 kcal',
    schedule: 'Morning & Sat',
    tagline: 'High-energy Punjabi dance workout that turns pure rhythm and joy into serious calorie burn.',
    popular: true,
    image: 'https://www.latitudeonegym.com/wp-content/uploads/2015/12/Bhangra-Classes.jpeg',
  },
  {
    slug: 'body-sculpting',
    title: 'Body Sculpting',
    category: 'Strength & Conditioning',
    level: 'Intermediate',
    duration: '50 min',
    calories: '380–520 kcal',
    schedule: 'Mon–Sat',
    tagline: 'Targeted resistance training with dumbbells and bands to tone, define, and strengthen every muscle.',
    popular: false,
    image: 'https://www.latitudeonegym.com/wp-content/uploads/2015/12/Body-Sculpting-Classes.jpeg',
  },
  {
    slug: 'cardio',
    title: 'Cardio',
    category: 'Cardio & Dance',
    level: 'All Levels',
    duration: '45 min',
    calories: '450–650 kcal',
    schedule: 'Mon–Sat',
    tagline: 'Endurance, burn, and core conditioning sessions engineered to accelerate fat loss and lung capacity.',
    popular: false,
    image: 'https://www.latitudeonegym.com/wp-content/uploads/2015/12/Cardio-classes.jpeg',
  },
  {
    slug: 'crossfit',
    title: 'CrossFit',
    category: 'Strength & Conditioning',
    level: 'High Intensity',
    duration: '45–60 min',
    calories: '600–850 kcal',
    schedule: 'Mon–Sat',
    tagline: 'Coach-led functional HIIT circuits building raw power, agility, speed, and athletic endurance.',
    popular: true,
    image: 'https://www.latitudeonegym.com/wp-content/uploads/2015/12/CrossFit-Classes.jpeg',
  },
  {
    slug: 'fitness-studio',
    title: 'Fitness Studio',
    category: 'Strength & Conditioning',
    level: 'Personalized',
    duration: '60 min',
    calories: 'Custom Plan',
    schedule: 'Mon–Sat',
    tagline: 'Result-driven personal training and individualized programs backed by expert nutrition coaching.',
    popular: false,
    image: 'https://www.latitudeonegym.com/wp-content/uploads/2015/12/Fitness-Studio.jpeg',
  },
  {
    slug: 'power-yoga',
    title: 'Power Yoga',
    category: 'Mind & Core',
    level: 'All Levels',
    duration: '55 min',
    calories: '300–450 kcal',
    schedule: 'Mon–Sat',
    tagline: 'Dynamic yoga flows blending core strength, deep posture work, breath control, and total recovery.',
    popular: false,
    image: 'https://www.latitudeonegym.com/wp-content/uploads/2015/12/Power-Yoga-Classes.jpeg',
  },
  {
    slug: 'spinning',
    title: 'Spinning',
    category: 'Cardio & Dance',
    level: 'High Intensity',
    duration: '45 min',
    calories: '500–800 kcal',
    schedule: 'Mon–Sat',
    tagline: 'Adrenaline-charged indoor cycling with energizing beats, sprint intervals, and lower-body toning.',
    popular: true,
    image: 'https://www.latitudeonegym.com/wp-content/uploads/2015/12/Spinning-Classes-1.jpeg',
  },
  {
    slug: 'strength',
    title: 'Strength',
    category: 'Strength & Conditioning',
    level: 'Progressive',
    duration: '60 min',
    calories: '420–600 kcal',
    schedule: 'Mon–Sat',
    tagline: 'Structured small-group barbell lifts—squats, presses, and pulls—designed for steady muscle gains.',
    popular: false,
    image: 'https://www.latitudeonegym.com/wp-content/uploads/2015/12/Strength-Classes-1.jpeg',
  },
  {
    slug: 'zumba',
    title: 'Zumba',
    category: 'Cardio & Dance',
    level: 'All Levels',
    duration: '45 min',
    calories: '450–650 kcal',
    schedule: 'Morning & Sat',
    tagline: 'Upbeat Latin & global dance fitness party that tones your lower body while keeping energy sky-high.',
    popular: true,
    image: 'https://www.latitudeonegym.com/wp-content/uploads/2015/12/Zumba-Classes.jpeg',
  },
];

const CATEGORIES = ['All', 'Cardio & Dance', 'Strength & Conditioning', 'Mind & Core'];

const Classes = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredClasses = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return CLASSES.filter((cls) => {
      const matchesCat = selectedCategory === 'All' || cls.category === selectedCategory;
      const matchesQuery =
        !query ||
        cls.title.toLowerCase().includes(query) ||
        cls.tagline.toLowerCase().includes(query) ||
        cls.category.toLowerCase().includes(query);
      return matchesCat && matchesQuery;
    });
  }, [selectedCategory, searchQuery]);

  const showPromoSpan = selectedCategory === 'All' && !searchQuery.trim();

  return (
    <div className="classes-page">
      {/* Hero Banner */}
      <section className="classes-hero">
        <div className="classes-hero-inner">
          <span className="classes-hero-eyebrow">TRAINING PROGRAMS</span>
          <h1>Find Your Training Style</h1>
          <p>
            From high-intensity CrossFit and Spinning to energizing Zumba, Bhangra, and Power Yoga —
            every session is guided by certified trainers.
          </p>

          <div className="classes-hero-stats">
            <div className="hero-stat-pill">
              <strong>10+</strong>
              <span>Specialized Classes</span>
            </div>
            <div className="hero-stat-pill">
              <strong>5 AM – 10:30 PM</strong>
              <span>Flexible Timings</span>
            </div>
            <div className="hero-stat-pill">
              <strong>All Levels</strong>
              <span>Beginner to Pro</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="classes-grid-section">
        {/* Filter & Search Toolbar */}
        <div className="classes-toolbar">
          <div className="classes-filter-tabs" role="tablist" aria-label="Filter classes by category">
            {CATEGORIES.map((category) => {
              const count =
                category === 'All'
                  ? CLASSES.length
                  : CLASSES.filter((c) => c.category === category).length;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={selectedCategory === category}
                  className={`filter-tab ${selectedCategory === category ? 'is-active' : ''}`}
                  onClick={() => setSelectedCategory(category)}
                >
                  <span>{category}</span>
                  <span className="filter-tab-count">{count}</span>
                </button>
              );
            })}
          </div>

          <div className="classes-search-box">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="2" />
              <path d="m21 21-4.35-4.35" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
            <input
              type="search"
              placeholder="Search classes (e.g. CrossFit, Yoga)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Search classes"
            />
          </div>
        </div>

        {/* Cards Grid */}
        {filteredClasses.length === 0 ? (
          <div className="classes-empty">
            <h3>No classes matched &ldquo;{searchQuery}&rdquo;</h3>
            <p>Try clearing your search or switching back to all programs.</p>
            <button
              type="button"
              className="classes-reset-btn"
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
              }}
            >
              Show All Classes
            </button>
          </div>
        ) : (
          <div className="classes-grid">
            {filteredClasses.map((cls, index) => (
              <Link
                key={cls.slug}
                to={`/classes/${cls.slug}`}
                className="class-card"
                style={{ animationDelay: `${Math.min(index * 45, 320)}ms` }}
              >
                <div className="class-card-media">
                  <div
                    className="class-card-img"
                    style={{ backgroundImage: `url(${cls.image})` }}
                  />
                  <div className="class-card-scrim" />

                  <div className="class-card-badges-top">
                    <span className="badge-category">{cls.category}</span>
                    {cls.popular && <span className="badge-popular">Popular</span>}
                  </div>

                  <div className="class-card-badges-bottom">
                    <span className="badge-meta">{cls.duration}</span>
                    <span className="badge-meta badge-meta--burn">{cls.calories}</span>
                  </div>
                </div>

                <div className="class-card-body">
                  <div className="class-card-head">
                    <h3>{cls.title}</h3>
                    <span className="class-card-arrow" aria-hidden="true">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                        <path
                          d="M7 17L17 7M17 7H9M17 7V15"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                  </div>

                  <p className="class-card-tagline">{cls.tagline}</p>

                  <div className="class-card-footer">
                    <div className="class-card-tags">
                      <span>{cls.level}</span>
                      <span>•</span>
                      <span>{cls.schedule}</span>
                    </div>
                    <span className="class-card-cta">
                      Explore
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <path
                          d="M5 12h14M13 6l6 6-6 6"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                  </div>
                </div>
              </Link>
            ))}

            {/* 2-col Promo CTA Card that fills the bottom row cleanly */}
            {showPromoSpan && (
              <div className="classes-promo-card">
                <div className="promo-card-content">
                  <span className="promo-eyebrow">JOIN THE CSTECH GYM</span>
                  <h2>Not sure which program fits your goal?</h2>
                  <p>
                    Get a personalized workout &amp; diet roadmap from our trainers, or pick a
                    flexible membership plan with full access to classes, spa, and swimming.
                  </p>
                </div>
                <div className="promo-card-actions">
                  <Link to="/register" className="promo-btn-primary">
                    Become a Member
                  </Link>
                  <Link to="/contact" className="promo-btn-outline">
                    Book Free Consultation
                  </Link>
                </div>
              </div>
            )}
          </div>
        )}
      </section>
    </div>
  );
};

export default Classes;
