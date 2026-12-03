import React from 'react';
import ServicePageLayout from '../components/ServicePageLayout';

const InfoPage = ({ title, desc = 'Explore our services at The CStech Gym.' }) => (
  <ServicePageLayout
    eyebrow="THE CSTECH GYM"
    title={title}
    subtitle={desc}
    ctaTitle="Want to learn more?"
    ctaText="Reach out to our Phagwara club team or register online to explore available memberships."
  >
    <div className="service-card">
      <h2>Program Details</h2>
      <p>Information for this program is being updated. Contact our team for schedules and enrollment details.</p>
    </div>
  </ServicePageLayout>
);

export default InfoPage;
