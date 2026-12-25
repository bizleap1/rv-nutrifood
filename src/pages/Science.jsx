import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const ingredientsList = [
  {
    id: 1,
    step: '01',
    name: 'Turmeric Extract',
    description: 'The foundation of Golden Elixir. Made with turmeric extract containing 95% curcumin.',
    image: '/ingredients/turmeric.webp',
    alt: 'Turmeric Extract with 95% curcumin'
  },
  {
    id: 2,
    step: '02',
    name: 'Ginger',
    description: 'A traditional botanical ingredient that adds natural warmth to the blend.',
    image: '/ingredients/ginger.webp',
    alt: 'Fresh Ginger botanical ingredient'
  },
  {
    id: 3,
    step: '03',
    name: 'Black Pepper',
    description: 'A complementary spice thoughtfully included in the curcumin formulation.',
    image: '/ingredients/black-pepper.webp',
    alt: 'Whole Black Peppercorns'
  },
  {
    id: 4,
    step: '04',
    name: 'Cardamom & Cinnamon',
    description: 'Aromatic spices that bring a naturally warm flavour to every serving.',
    image: '/ingredients/natural-spices.webp',
    alt: 'Cardamom pods and Cinnamon sticks'
  }
];

const Science = () => {
  return (
    <main className="science-page-container" style={{ backgroundColor: '#FAF9F5', color: '#242824', minHeight: '100vh' }}>
      {/* Header */}
      <section
        style={{
          paddingTop: 'calc(var(--header-height) + 2.75rem)',
          paddingBottom: '2.25rem',
          background: 'linear-gradient(to bottom, #E9EDE5 0%, #FAF9F5 100%)',
          textAlign: 'center'
        }}
      >
        <div className="container" style={{ maxWidth: '780px' }}>
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            style={{
              display: 'block',
              fontWeight: 500,
              fontSize: '13px',
              color: '#B99A55',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              marginBottom: '0.75rem'
            }}
          >
            GOLDEN ELIXIR BOTANICALS
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.05 }}
            style={{
              fontWeight: 500,
              fontSize: 'clamp(2rem, 4.5vw, 3.25rem)',
              color: '#143420',
              lineHeight: 1.12,
              margin: '0 0 0.85rem 0',
              letterSpacing: '-0.025em'
            }}
          >
            Nature behind every sachet.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            style={{
              fontSize: '1.05rem',
              color: '#242824',
              opacity: 0.85,
              lineHeight: 1.6,
              margin: 0
            }}
          >
            A thoughtful blend of botanical ingredients.
          </motion.p>
        </div>
      </section>

      {/* Alternating Image-Text Showcase */}
      <section style={{ padding: '1.5rem 0 3.25rem 0' }}>
        <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
          {ingredientsList.map((item, idx) => {
            const isReversed = idx % 2 === 1;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.55 }}
                className={`ingredient-row ${isReversed ? 'ingredient-row--reversed' : ''}`}
              >
                <div
                  className="ingredient-img-col"
                  style={{
                    borderRadius: '14px',
                    overflow: 'hidden',
                    aspectRatio: '4 / 3',
                    backgroundColor: '#E9EDE5'
                  }}
                >
                  <img
                    src={item.image}
                    alt={item.alt}
                    loading="lazy"
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      display: 'block'
                    }}
                  />
                </div>

                <div
                  className="ingredient-text-col"
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'flex-start',
                    gap: '0.75rem'
                  }}
                >
                  <span
                    style={{
                      fontSize: '0.85rem',
                      fontWeight: 600,
                      letterSpacing: '0.1em',
                      color: '#B99A55'
                    }}
                  >
                    {item.step}
                  </span>
                  <h2
                    style={{
                      fontSize: 'clamp(1.6rem, 3vw, 2.25rem)',
                      fontWeight: 500,
                      color: '#143420',
                      margin: 0,
                      lineHeight: 1.15,
                      letterSpacing: '-0.02em'
                    }}
                  >
                    {item.name}
                  </h2>
                  <p
                    style={{
                      fontSize: '1.05rem',
                      color: '#242824',
                      lineHeight: 1.6,
                      margin: 0,
                      maxWidth: '460px',
                      opacity: 0.9
                    }}
                  >
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Compact Split Golden Elixir CTA */}
      <section style={{ padding: '3rem 0 4rem 0', backgroundColor: '#E9EDE5' }}>
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="mobile-stack"
            style={{
              maxWidth: '960px',
              margin: '0 auto',
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 'clamp(1.75rem, 4vw, 3.5rem)',
              alignItems: 'center'
            }}
          >
            <div
              style={{
                borderRadius: '14px',
                overflow: 'hidden',
                aspectRatio: '5 / 4',
                backgroundColor: '#FAF9F5'
              }}
            >
              <img
                src="/products/golden-elixir-box.webp"
                alt="Golden Elixir Box"
                loading="lazy"
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '0.85rem' }}>
              <span style={{ fontSize: '13px', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#B99A55' }}>
                30 SACHETS × 2G | 60G
              </span>
              <h2
                style={{
                  fontSize: 'clamp(1.75rem, 3.2vw, 2.35rem)',
                  fontWeight: 500,
                  color: '#143420',
                  margin: 0,
                  letterSpacing: '-0.02em',
                  lineHeight: 1.15
                }}
              >
                Golden Elixir
              </h2>
              <p
                style={{
                  fontSize: '1rem',
                  color: '#242824',
                  margin: '0 0 0.5rem 0',
                  lineHeight: 1.6,
                  opacity: 0.9
                }}
              >
                Enriched with Natural Curcumin. Crafted for your everyday golden ritual.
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
                  padding: '0.8rem 1.75rem',
                  textDecoration: 'none'
                }}
              >
                Shop Now
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
};

export default Science;
