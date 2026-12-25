import React from 'react';
import { Link } from 'react-router-dom';
import { Hexagon } from 'lucide-react';
import { motion } from 'framer-motion';

const FeatureSection = () => {
  return (
    <section className="feature-section">
      <motion.div
        className="feature-image-wrapper"
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
      >
        <img
          src="/products/golden-ritual.webp"
          alt="Golden Elixir Daily Ritual"
          className="feature-image"
        />
      </motion.div>
      <motion.div
        className="feature-content"
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <h2 className="feature-title" style={{ color: '#143420' }}>
          The Goodness<br />of Curcumin.
        </h2>
        <p className="feature-desc" style={{ maxWidth: '520px', lineHeight: '1.6', marginBottom: '2rem', color: '#242824' }}>
          Inspired by nature. Crafted for everyday wellness.
        </p>
        <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 2.5rem 0', color: '#242824', fontSize: '1.15rem', lineHeight: '1.6', maxWidth: '520px' }}>
          <li style={{ marginBottom: '1rem', display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
            <div style={{ color: '#B99A55', flexShrink: 0, marginTop: '4px', display: 'flex' }}><Hexagon size={20} /></div>
            <span>Turmeric extract with 95% curcumin</span>
          </li>
          <li style={{ marginBottom: '1rem', display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
            <div style={{ color: '#B99A55', flexShrink: 0, marginTop: '4px', display: 'flex' }}><Hexagon size={20} /></div>
            <span>Blended with natural spices</span>
          </li>
          <li style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
            <div style={{ color: '#B99A55', flexShrink: 0, marginTop: '4px', display: 'flex' }}><Hexagon size={20} /></div>
            <span>Easy to incorporate into your daily routine</span>
          </li>
        </ul>
        <div className="feature-btn-wrapper">
          <Link
            to="/product/1"
            className="feature-btn"
            style={{
              backgroundColor: '#143420',
              color: '#FFFFFF',
              borderColor: '#143420'
            }}
          >
            Discover Golden Elixir
          </Link>
        </div>
      </motion.div>
    </section>
  );
};

export default FeatureSection;
