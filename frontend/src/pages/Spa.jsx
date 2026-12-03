import React from 'react';
import ServicePageLayout from '../components/ServicePageLayout';

const AROMAS = [
  {
    tag: 'INVIGORATING',
    name: 'Rosemary Mint',
    desc: 'A crisp, refreshing blend of certified organic rosemary, peppermint, lavender, and marjoram to awaken sore muscles.',
  },
  {
    tag: 'CALMING',
    name: 'Shampure Bouquet',
    desc: 'A deeply soothing bouquet of 25 pure flower & plant essences including ylang-ylang, petitgrain, lavender, lemon, and bergamot.',
  },
  {
    tag: 'UPLIFTING',
    name: 'Beautifying Blend',
    desc: 'An uplifting aromatic infusion of organic lavender, rosemary, and bergamot designed to restore mood and balance.',
  },
];

const AMENITIES = [
  { title: 'Steam Rooms', desc: 'Open pores, flush post-workout tension, and promote deep respiratory relaxation.' },
  { title: 'Dry Saunas', desc: 'Gentle heat therapy to ease muscle stiffness and improve circulation.' },
  { title: 'Luxury Locker Rooms', desc: 'Clean, private changing suites equipped for seamless transitions from workout to day.' },
  { title: 'Soothing Massages', desc: 'Dedicated quiet recovery sessions that melt away daily stress.' },
];

const Spa = () => (
  <ServicePageLayout
    eyebrow="RECOVERY & RELAXATION"
    title="Luxury Spa & Steam"
    subtitle="Leave the noise outside. Restore sore muscles, calm your mind, and recover faster with our dedicated spa amenities."
    highlights={[
      { value: 'Steam & Sauna', label: 'Heat Recovery' },
      { value: '3 Signature', label: 'Organic Aromas' },
      { value: 'Private Suites', label: 'Luxury Lockers' },
    ]}
    ctaTitle="Unwind After Every Workout"
    ctaText="Enjoy specialized spa, steam, and sauna access right inside The CStech Gym in Phagwara."
  >
    <div className="service-card">
      <h2>Slow Down &amp; Reset</h2>
      <p>
        Great training requires equally great recovery. Specialized spa services at{' '}
        <strong>The CStech Gym</strong> are designed to balance the stress of busy city schedules.
        Step away from your phone, breathe deeply, and enjoy restorative heat therapy and soothing
        massage care.
      </p>
      <div className="service-feature-grid">
        {AMENITIES.map((item) => (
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
      <h2>Signature Botanical Aromas</h2>
      <p>Every session incorporates calming botanical essences tailored to how you want to feel:</p>
      <div className="service-steps-grid">
        {AROMAS.map((aroma) => (
          <div key={aroma.name} className="service-step-card">
            <span className="service-step-num">{aroma.tag}</span>
            <h3>{aroma.name}</h3>
            <p>{aroma.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </ServicePageLayout>
);

export default Spa;
