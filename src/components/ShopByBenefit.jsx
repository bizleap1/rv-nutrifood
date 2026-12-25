import React from 'react';
import { Link } from 'react-router-dom';

const ShopByBenefit = () => {
  return (
    <section id="ingredients" className="benefit-panels-section">
      <Link to="/product/1" className="benefit-panel panel-sleep" style={{ textDecoration: 'none' }}>
        <div className="panel-overlay"></div>
        <h3 className="panel-rotated-text">
          Turmeric Extract
          <span style={{ display: 'block', fontSize: '0.72rem', fontWeight: 500, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#143420', opacity: 0.85, marginTop: '0.2rem' }}>
            95% Curcumin
          </span>
        </h3>
      </Link>
      <Link to="/product/1" className="benefit-panel panel-heart" style={{ textDecoration: 'none' }}>
        <div className="panel-overlay"></div>
        <h3 className="panel-rotated-text">Ginger</h3>
      </Link>
      <Link to="/product/1" className="benefit-panel panel-bone" style={{ textDecoration: 'none' }}>
        <div className="panel-overlay"></div>
        <h3 className="panel-rotated-text">Black Pepper</h3>
      </Link>
      <Link to="/product/1" className="benefit-panel panel-daily" style={{ textDecoration: 'none' }}>
        <div className="panel-overlay"></div>
        <h3 className="panel-rotated-text">Cardamom &amp; Cinnamon</h3>
      </Link>
    </section>
  );
};

export default ShopByBenefit;
