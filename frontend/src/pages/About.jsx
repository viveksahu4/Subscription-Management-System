import React from 'react';
import ServicePageLayout from '../components/ServicePageLayout';
import './About.css';

const MISSION_POINTS = [
  {
    num: '01',
    title: 'High-Performance Training Spaces',
    desc: 'Offer safe, spacious, modern strength & conditioning areas welcoming fitness-conscious members across all age groups.',
  },
  {
    num: '02',
    title: 'Healthy Community Initiatives',
    desc: 'Give back to society through wellness drives and education that add energy and longevity to everyday lifestyles.',
  },
  {
    num: '03',
    title: 'Continuously Upskilled Coaches',
    desc: 'Train our fitness experts with global exercise science trends so members always get safe, evidence-backed guidance.',
  },
  {
    num: '04',
    title: 'Fun, Passion & Innovation',
    desc: 'Bring music, energy, and creativity into both personal coaching and group sessions like Zumba, Bhangra, and Spinning.',
  },
  {
    num: '05',
    title: 'Client-Specific Solutions',
    desc: 'Revolutionize fitness with individualized workout and nutrition plans built around your unique body and schedule.',
  },
];

const About = () => (
  <ServicePageLayout
    eyebrow="OUR STORY • EST. 2006"
    title="About The CStech Gym"
    subtitle="Phagwara's multi-specialty wellness hub uniting strength training, group studios, nutrition counseling, luxury spa, and swimming."
    highlights={[
      { value: 'Since 2006', label: 'Serving Phagwara' },
      { value: 'Multi-Specialty', label: 'Gym • Spa • Yoga • Pool' },
      { value: 'Certified Team', label: 'Trainers & Nutritionists' },
    ]}
    ctaTitle="Experience The CStech Gym in Person"
    ctaText="Visit us at LPU Unimall, Phagwara or create your online member account to explore flexible plans."
  >
    <div className="service-card">
      <h2>Who We Are</h2>
      <p>
        At <strong>The CStech Gym</strong>, our purpose is simple: give every person in Phagwara the
        opportunity to live a stronger, healthier, and more confident life. Founded in 2006, we
        pioneered a multi-specialty fitness concept integrating strength training, spa recovery,
        power yoga, and group aerobics under one roof.
      </p>
      <p>
        Rated among the largest and most trusted fitness facilities in Phagwara, Punjab, we combine
        well-maintained equipment, structured coaching, and transparent digital subscription management.
      </p>
    </div>

    <div id="vision" className="about-vm-grid">
      <div className="service-card about-vm-card">
        <span className="about-vm-tag">OUR VISION</span>
        <h2>Leading With Trust &amp; Innovation</h2>
        <p>
          The CStech Gym envisions being Phagwara&apos;s most trusted high-tech fitness destination,
          offering all-inclusive training, body toning, and deep relaxation under a single roof.
        </p>
      </div>

      <div className="service-card about-vm-card about-vm-card--accent">
        <span className="about-vm-tag">OUR PHILOSOPHY</span>
        <h2>Fitness As A State Of Mind</h2>
        <p>
          In changing times when wellness goes beyond appearance, our commitment and disciplined
          coaching empower members to build sustainable strength, clarity, and self-confidence.
        </p>
      </div>
    </div>

    <div className="service-card">
      <h2>Our Mission In Action</h2>
      <p>Every year since our inception, our mission has guided how we coach, serve, and grow:</p>
      <div className="about-mission-list">
        {MISSION_POINTS.map((item) => (
          <div key={item.num} className="about-mission-item">
            <span className="mission-num">{item.num}</span>
            <div>
              <strong>{item.title}</strong>
              <p>{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </ServicePageLayout>
);

export default About;
