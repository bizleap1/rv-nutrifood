import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useLenis } from 'lenis/react';

const Hero = () => {
  const lenis = useLenis();

  const handleShopClick = (e) => {
    const target = document.getElementById('shop');
    if (target) {
      e.preventDefault();
      if (lenis) {
        lenis.scrollTo(target, { offset: -50, duration: 1.2 });
      } else {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <section className="hero">
      <img
        src="/products/golden-elixir-hero.webp"
        alt="RV Nutrifoods Golden Elixir"
        className="hero-bg-image"
      />
      <div className="container hero-container">
        <div className="hero-content">
          <motion.div
            className="hero-text-block"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, staggerChildren: 0.2 }}
          >
            <motion.span
              className="hero-eyebrow"
              style={{ display: 'block', position: 'relative', top: '0.75rem', fontFamily: '"Space Grotesk", sans-serif', fontWeight: 500, fontSize: '14px', color: '#B99A55', letterSpacing: '0.1em', textTransform: 'uppercase' }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              ENRICHED WITH NATURAL CURCUMIN
            </motion.span>
            <motion.h1
              className="hero-main-title"
              style={{ fontFamily: '"Cairo", sans-serif', fontWeight: 600, color: '#143420', lineHeight: '1.1', margin: '1rem 0', letterSpacing: '0.02em' }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              Rooted in Nature.<br />Made for Wellness.
            </motion.h1>
            <motion.div
              className="bg-gradient-to-r from-[#B99A55] to-transparent"
              style={{ width: '60px', height: '3px', margin: '1.5rem 0', borderRadius: '4px' }}
              initial={{ opacity: 0, width: 0 }}
              animate={{ opacity: 1, width: 60 }}
              transition={{ duration: 0.8, delay: 0.5 }}
            ></motion.div>
            <motion.p
              className="hero-main-desc"
              style={{ fontFamily: '"Inter", sans-serif', fontWeight: 400, color: '#242824', lineHeight: '1.6', opacity: 0.9, maxWidth: '500px', marginBottom: '2.5rem' }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              Your everyday golden ritual.
            </motion.p>
            <motion.div
              className="hero-actions"
              style={{ display: 'flex', gap: '1rem', width: '100%', flexWrap: 'wrap', marginBottom: '3rem' }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
            >
              <Link to="/#shop" onClick={handleShopClick} className="btn hero-btn core-hero-btn" style={{ fontFamily: '"Space Grotesk", sans-serif', fontWeight: 600, fontSize: '16px', minWidth: '153px', textAlign: 'center', backgroundColor: '#143420', color: '#FFFFFF', border: '1px solid #143420', borderRadius: '6px', padding: '0.75rem 1.35rem', boxShadow: 'none', transition: 'all 0.2s ease' }}>
                Shop Now
              </Link>
            </motion.div>

          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
