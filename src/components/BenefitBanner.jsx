import React from 'react';
import { Leaf, Sparkles, Sun } from 'lucide-react';

const BenefitBanner = () => {
  return (
    <section className="benefit-banner" style={{ marginTop: 0 }}>
      <div className="banner-item">
        <Leaf size={34} strokeWidth={1.25} style={{ color: '#B99A55', flexShrink: 0 }} />
        <p>
          <strong style={{ display: 'block', fontWeight: 600, color: '#FAF9F5', marginBottom: '0.15rem' }}>Rooted in Nature</strong>
          Botanical ingredients
        </p>
      </div>

      <div className="banner-item">
        <Sparkles size={34} strokeWidth={1.25} style={{ color: '#B99A55', flexShrink: 0 }} />
        <p>
          <strong style={{ display: 'block', fontWeight: 600, color: '#FAF9F5', marginBottom: '0.15rem' }}>95% Curcumin</strong>
          In turmeric extract
        </p>
      </div>

      <div className="banner-item">
        <Sun size={34} strokeWidth={1.25} style={{ color: '#B99A55', flexShrink: 0 }} />
        <p>
          <strong style={{ display: 'block', fontWeight: 600, color: '#FAF9F5', marginBottom: '0.15rem' }}>Everyday Wellness</strong>
          Simple daily ritual
        </p>
      </div>
    </section>
  );
};

export default BenefitBanner;
