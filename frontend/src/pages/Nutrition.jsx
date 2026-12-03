import React from 'react';
import ServicePageLayout from '../components/ServicePageLayout';

const NUTRIENT_PILLARS = [
  { title: 'Smart Macro Balance', desc: 'Right protein, carbs, and healthy fats calibrated to your daily activity.' },
  { title: 'Vitamin & Mineral Density', desc: 'Spot micronutrient gaps early to boost immunity, focus, and workout recovery.' },
  { title: 'Heart-Healthy Fats', desc: 'Prioritize Omega-3 and Omega-6 balance while reducing excess saturated fat and sodium.' },
  { title: 'Sustainable Meal Journaling', desc: 'Build weekly meal plans around foods you enjoy — no rigid starvation templates.' },
];

const Nutrition = () => (
  <ServicePageLayout
    eyebrow="HEALTH & FITNESS"
    title="Complete Balanced Nutrition"
    subtitle="Real success comes from balanced nourishment at the right calorie level using real, everyday healthy foods."
    highlights={[
      { value: 'Custom', label: 'Weekly Meal Plans' },
      { value: 'Calorie + Macro', label: 'Goal Precision' },
      { value: 'Sustainable', label: 'Foods You Love' },
    ]}
    ctaTitle="Pair Your Workouts With Real Nutrition"
    ctaText="Join The CStech Gym in Phagwara for personalized nutrition planning built around your lifestyle."
  >
    <div className="service-card">
      <h2>More Than Just Counting Calories</h2>
      <p>
        When you are ready to transform how you look, feel, and perform, the certified
        nutritionists at <strong>The CStech Gym</strong> help you build weekly meal plans tailored to
        your goals — showing you the right foods, portions, and nutrient combinations for your
        routine.
      </p>
    </div>

    <div className="service-card">
      <h2>Our 3-Step Nutrition Framework</h2>
      <div className="service-steps-grid">
        <div className="service-step-card">
          <span className="service-step-num">01 • ANALYZE</span>
          <h3>How It Works</h3>
          <p>
            Review the foods you normally eat to spot excess saturated fats, sodium, or missing
            vitamins and minerals.
          </p>
        </div>
        <div className="service-step-card">
          <span className="service-step-num">02 • PLAN</span>
          <h3>Delivering Results</h3>
          <p>
            Members who actively plan meals outperform rigid templates. Upgrade favorite dishes
            instead of abandoning them.
          </p>
        </div>
        <div className="service-step-card">
          <span className="service-step-num">03 • THRIVE</span>
          <h3>Vibrant Health</h3>
          <p>
            Combine proper calories with Omega-3s, fiber, and micronutrients to support heart health,
            hormones, and energy.
          </p>
        </div>
      </div>

      <div className="service-feature-grid" style={{ marginTop: '1.25rem' }}>
        {NUTRIENT_PILLARS.map((item) => (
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

export default Nutrition;
