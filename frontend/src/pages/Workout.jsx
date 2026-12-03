import React from 'react';
import ServicePageLayout from '../components/ServicePageLayout';

const PILLARS = [
  { title: 'Form-First Foundation', desc: 'Master safe movement patterns in your opening weeks to build stability and confidence.' },
  { title: 'Compound Strength', desc: 'Multi-joint lifts that recruit major muscle groups for higher definition and calorie burn.' },
  { title: 'On-Site Recovery Support', desc: 'Integrated physical guidance, massage recovery, and nutrition alignment beyond the gym floor.' },
  { title: 'Community Accountability', desc: 'Supportive trainers and fellow members who keep you consistent week after week.' },
];

const Workout = () => (
  <ServicePageLayout
    eyebrow="HEALTH & FITNESS"
    title="Workout & Personal Coaching"
    subtitle="Empower yourself with structured compound training, attentive form coaching, and a full-circle wellness team focused on long-term results."
    highlights={[
      { value: '4-Week', label: 'Beginner Onboarding' },
      { value: 'Compound', label: 'Full-Body Efficiency' },
      { value: 'Coach-Led', label: 'Form & Progression' },
    ]}
    ctaTitle="Start Training With Purpose"
    ctaText="Join The CStech Gym in Phagwara and get a structured workout plan matched to your fitness level."
  >
    <div className="service-card">
      <h2>Build Your Foundation First</h2>
      <p>
        Whether you are returning after a break or stepping onto the gym floor for the very first
        time, your opening weeks at <strong>The CStech Gym</strong> focus on mastering clean
        exercise form, joint stability, and sustainable baseline strength.
      </p>
      <p>
        Health is a full circle — that is why we bring together result-based personal training,
        recovery therapy, and nutrition services so your progress continues long after your last set.
      </p>
    </div>

    <div className="service-card">
      <h2>Why Compound Training Works Faster</h2>
      <p>
        Instead of wasting hours on isolated movements alone, our structured 4-week ramp-up
        combines thorough warm-ups with compound exercises that engage multiple major muscle groups
        at once — building crisp muscle definition while maximizing fat burn.
      </p>
      <div className="service-feature-grid">
        {PILLARS.map((item) => (
          <div key={item.title} className="service-feature-item">
            <span className="service-check" aria-hidden="true">✓</span>
            <div>
              <strong>{item.title}</strong>
              <span>{item.desc}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  </ServicePageLayout>
);

export default Workout;
