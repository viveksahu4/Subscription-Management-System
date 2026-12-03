import React from 'react';
import ServicePageLayout from '../components/ServicePageLayout';

const SWIM_BENEFITS = [
  { title: 'Zero Joint Impact', desc: 'Water buoyancy cushions knees, hips, and ankles while engaging every major muscle.' },
  { title: 'Cool & Refreshing Cardio', desc: 'Train longer without overheating — ideal for building aerobic stamina comfortably.' },
  { title: 'Lower Back & Arthritis Relief', desc: 'Soothing warm-water resistance eases stiffness and supports safe rehabilitation.' },
  { title: 'Metabolic & Sugar Control', desc: 'Burns steady calories and supports healthy weight and blood-sugar management.' },
];

const Swimming = () => (
  <ServicePageLayout
    eyebrow="AQUATIC CARDIO"
    title="Swimming Pool"
    subtitle="The ideal low-impact match for a complete cardiovascular and full-body endurance workout — cool, refreshing, and gentle on joints."
    highlights={[
      { value: '2.5 hrs/wk', label: 'Trainer Recommended' },
      { value: 'Zero Impact', label: 'Joint-Friendly' },
      { value: 'All Ages', label: 'Lap & Guided Swim' },
    ]}
    ctaTitle="Dive Into Better Stamina"
    ctaText="Join The CStech Gym in Phagwara and get access to one of the city's finest indoor swimming pools."
  >
    <div className="service-card">
      <h2>Complete Cardio Without The Joint Strain</h2>
      <p>
        If you want the full heart-health and fat-burning benefits of cardio without high-impact
        pounding, swimming at <strong>The CStech Gym</strong> is your ideal match. The water keeps
        your body cool while delivering full-body resistance from head to toe.
      </p>
      <p>
        Our experienced trainers recommend aiming for <strong>2.5 hours of swimming per week</strong>{' '}
        — either as dedicated lap sessions at your own pace or paired with strength, yoga, or
        cycling workouts.
      </p>
    </div>

    <div className="service-card">
      <h2>Why Members Love Pool Training</h2>
      <div className="service-feature-grid">
        {SWIM_BENEFITS.map((item) => (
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

export default Swimming;
