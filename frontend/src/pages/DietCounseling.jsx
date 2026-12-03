import React from 'react';
import ServicePageLayout from '../components/ServicePageLayout';

const BENEFITS = [
  { title: 'Sports Performance', desc: 'Fuel workouts and speed up recovery with targeted macro timing.' },
  { title: 'Core Stability & Strength', desc: 'Support lean muscle synthesis and neuromuscular resilience.' },
  { title: 'Energy & Stamina', desc: 'Eliminate mid-day crashes with balanced complex carbs and micronutrients.' },
  { title: 'Fat Loss & Muscle Tone', desc: 'Sustainable calorie deficits that preserve lean muscle mass.' },
  { title: 'Mobility & Recovery', desc: 'Anti-inflammatory whole foods that support joints and flexibility.' },
  { title: 'Habit Coaching', desc: 'Practical strategies to overcome cravings, emotional eating, and late-night binging.' },
];

const AUDIENCE = [
  'Individuals & Beginners',
  'Working Professionals & Corporates',
  'Athletes & Sportspersons',
  'Senior Citizens',
  'Teenagers & Students',
];

const DietCounseling = () => (
  <ServicePageLayout
    eyebrow="NUTRITION & LIFESTYLE"
    title="Diet Counseling"
    subtitle="Personalized, whole-food nutrition coaching designed to fuel your workouts, transform body composition, and build lifelong eating habits."
    highlights={[
      { value: '1-on-1', label: 'Certified Counselors' },
      { value: 'Weekly', label: 'Progress Check-Ins' },
      { value: 'Whole Foods', label: 'Zero Crash Diets' },
    ]}
    ctaTitle="Book Your 1-on-1 Diet Consultation"
    ctaText="Join The CStech Gym in Phagwara for practical, affordable diet counseling paired with your training plan."
  >
    <div className="service-card">
      <h2>Why Exercise Alone Isn&apos;t Enough</h2>
      <p>
        Training without proper nutrition is like rowing against the current — you work hard but
        rarely see the transformation you deserve. At <strong>The CStech Gym</strong>, our certified
        diet counselors help you choose the right daily fuel so every gym session delivers stronger,
        faster results.
      </p>
      <p>
        Instead of confusing internet fads, we offer practical 1-on-1 sessions built around real
        Indian and whole-food meals you actually enjoy.
      </p>
    </div>

    <div className="service-card">
      <h2>What Our Diet Counseling Helps You Achieve</h2>
      <div className="service-feature-grid">
        {BENEFITS.map((item) => (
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

    <div className="service-card">
      <h2>How Our Weekly Check-Ins Work</h2>
      <div className="service-steps-grid">
        <div className="service-step-card">
          <span className="service-step-num">STEP 01</span>
          <h3>Diet Audit</h3>
          <p>We review your current meals, eating schedule, cravings, and health targets.</p>
        </div>
        <div className="service-step-card">
          <span className="service-step-num">STEP 02</span>
          <h3>Smart Swaps</h3>
          <p>Easy food substitutions and nutrient balancing without forcing extreme restrictions.</p>
        </div>
        <div className="service-step-card">
          <span className="service-step-num">STEP 03</span>
          <h3>Weekly Tuning</h3>
          <p>Every week we adjust portions and troubleshoot plateaus so your progress stays steady.</p>
        </div>
      </div>

      <h2 style={{ marginTop: '1.5rem' }}>Who We Coach</h2>
      <div className="service-chip-row">
        {AUDIENCE.map((group) => (
          <span key={group} className="service-chip">{group}</span>
        ))}
      </div>
    </div>
  </ServicePageLayout>
);

export default DietCounseling;
