import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const AboutContact = () => {
  return (
    <main className="about-contact-page" style={{ minHeight: '100vh', backgroundColor: '#FAF9F5', color: '#242824' }}>
      {/* Full-Width Botanical Landscape Hero */}
      <section className="hero">
        <img
          src="/products/about-hero.jpg"
          alt="RV Nutrifoods natural botanical spices"
          className="hero-bg-image"
        />
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(to right, rgba(250, 249, 245, 0.8) 0%, rgba(250, 249, 245, 0.5) 38%, rgba(250, 249, 245, 0) 65%)',
            zIndex: 1,
            pointerEvents: 'none'
          }}
        />
        <div className="container hero-container">
          <div className="hero-content">
            <motion.div
              className="hero-text-block"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <span
                className="hero-eyebrow"
                style={{
                  display: 'block',
                  fontFamily: '"Space Grotesk", sans-serif',
                  fontWeight: 600,
                  fontSize: '14px',
                  color: '#9C7E3B',
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase'
                }}
              >
                ABOUT RV NUTRIFOODS
              </span>
              <h1
                className="hero-main-title"
                style={{
                  fontFamily: '"Cairo", sans-serif',
                  fontWeight: 600,
                  color: '#143420',
                  lineHeight: 1.1,
                  margin: '1rem 0',
                  letterSpacing: '0.02em'
                }}
              >
                Rooted in nature.<br />Driven by purpose.
              </h1>
              <div
                className="bg-gradient-to-r from-[#B99A55] to-transparent"
                style={{ width: '60px', height: '3px', margin: '1.5rem 0', borderRadius: '4px' }}
              />
              <p
                className="hero-main-desc"
                style={{
                  fontFamily: '"Inter", sans-serif',
                  fontWeight: 500,
                  color: '#143420',
                  lineHeight: 1.6,
                  maxWidth: '500px',
                  margin: 0
                }}
              >
                RV Nutrifoods brings botanical ingredients into convenient everyday wellness routines.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Story, Philosophy & Approach */}
      <section style={{ padding: '4.5rem 0', backgroundColor: '#FAF9F5' }}>
        <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: '4.5rem' }}>
          {/* Our Story */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65 }}
            className="mobile-stack"
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 'clamp(2rem, 5vw, 4.5rem)',
              alignItems: 'center'
            }}
          >
            <div style={{ borderRadius: '16px', overflow: 'hidden', aspectRatio: '4 / 3', backgroundColor: '#E9EDE5' }}>
              <img
                src="/ingredients/natural-spices.webp"
                alt="Botanical spices"
                loading="lazy"
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <span style={{ fontFamily: '"Space Grotesk", sans-serif', fontSize: '13px', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#B99A55' }}>
                OUR STORY
              </span>
              <h2 style={{ fontFamily: '"Cairo", sans-serif', fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', fontWeight: 600, color: '#143420', margin: 0, lineHeight: 1.15 }}>
                Everyday Botanical Wellness
              </h2>
              <p style={{ fontSize: '1.05rem', color: '#242824', lineHeight: 1.65, margin: 0 }}>
                RV Nutrifoods brings botanical ingredients into convenient everyday wellness routines.
              </p>
            </div>
          </motion.div>

          {/* Our Philosophy & Approach */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65 }}
            className="mobile-stack"
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '2rem'
            }}
          >
            <div
              style={{
                backgroundColor: '#FFFFFF',
                border: '1px solid #E9EDE5',
                borderRadius: '16px',
                padding: 'clamp(1.75rem, 3vw, 2.5rem)'
              }}
            >
              <span style={{ fontFamily: '"Space Grotesk", sans-serif', fontSize: '13px', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#B99A55', display: 'block', marginBottom: '0.75rem' }}>
                OUR PHILOSOPHY
              </span>
              <h3 style={{ fontFamily: '"Cairo", sans-serif', fontSize: '1.5rem', fontWeight: 600, color: '#143420', margin: '0 0 0.75rem 0' }}>
                Simplicity First
              </h3>
              <p style={{ fontSize: '1rem', color: '#242824', lineHeight: 1.6, margin: 0 }}>
                Inspired by nature, focused on simplicity.
              </p>
            </div>

            <div
              style={{
                backgroundColor: '#FFFFFF',
                border: '1px solid #E9EDE5',
                borderRadius: '16px',
                padding: 'clamp(1.75rem, 3vw, 2.5rem)'
              }}
            >
              <span style={{ fontFamily: '"Space Grotesk", sans-serif', fontSize: '13px', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#B99A55', display: 'block', marginBottom: '0.75rem' }}>
                OUR APPROACH
              </span>
              <h3 style={{ fontFamily: '"Cairo", sans-serif', fontSize: '1.5rem', fontWeight: 600, color: '#143420', margin: '0 0 0.75rem 0' }}>
                Thoughtful Formulations
              </h3>
              <p style={{ fontSize: '1rem', color: '#242824', lineHeight: 1.6, margin: 0 }}>
                Thoughtfully selected ingredients, convenient formulations and everyday wellness.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Product */}
      <section style={{ padding: '4rem 0 5.5rem 0', backgroundColor: '#E9EDE5' }}>
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65 }}
            className="mobile-stack"
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 'clamp(2rem, 5vw, 4.5rem)',
              alignItems: 'center',
              maxWidth: '1040px',
              margin: '0 auto'
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '1rem' }}>
              <span style={{ fontFamily: '"Space Grotesk", sans-serif', fontSize: '13px', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#B99A55' }}>
                FEATURED PRODUCT
              </span>
              <h2 style={{ fontFamily: '"Cairo", sans-serif', fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)', fontWeight: 600, color: '#143420', margin: 0, lineHeight: 1.15 }}>
                Golden Elixir
              </h2>
              <p style={{ fontSize: '1.05rem', color: '#242824', lineHeight: 1.6, margin: '0 0 0.75rem 0' }}>
                Golden Elixir — Enriched with Natural Curcumin.
              </p>
              <Link
                to="/product/1"
                className="btn hero-btn"
                style={{
                  fontFamily: '"Space Grotesk", sans-serif',
                  fontWeight: 600,
                  fontSize: '16px',
                  display: 'inline-block',
                  backgroundColor: '#143420',
                  color: '#FFFFFF',
                  border: '1px solid #143420',
                  borderRadius: '6px',
                  padding: '0.85rem 1.75rem',
                  textDecoration: 'none'
                }}
              >
                Shop Golden Elixir
              </Link>
            </div>

            <div style={{ borderRadius: '16px', overflow: 'hidden', aspectRatio: '5 / 4', backgroundColor: '#FAF9F5' }}>
              <img
                src="/products/golden-elixir-box.webp"
                alt="RV Nutrifoods Golden Elixir"
                loading="lazy"
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              />
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
};

export default AboutContact;
