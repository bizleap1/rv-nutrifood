import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';

const BotanicalSprig = ({ className }) => (
  <svg
    className={className}
    viewBox="0 0 180 120"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M8 112 C42 74, 88 46, 168 18"
      stroke="#C5A267"
      strokeWidth="1.2"
      strokeLinecap="round"
    />
    <path
      d="M44 79 C38 60, 44 46, 56 42 C60 56, 55 72, 44 79 Z"
      stroke="#C5A267"
      strokeWidth="1.1"
    />
    <path
      d="M52 73 C68 78, 82 76, 92 66 C78 60, 62 63, 52 73 Z"
      stroke="#C5A267"
      strokeWidth="1.1"
    />
    <path
      d="M80 54 C74 36, 80 22, 92 18 C96 32, 91 47, 80 54 Z"
      stroke="#C5A267"
      strokeWidth="1.1"
    />
    <path
      d="M90 48 C106 54, 122 52, 132 42 C118 35, 102 38, 90 48 Z"
      stroke="#C5A267"
      strokeWidth="1.1"
    />
    <path
      d="M118 34 C115 20, 121 10, 132 8 C134 20, 129 30, 118 34 Z"
      stroke="#C5A267"
      strokeWidth="1.1"
    />
    <path
      d="M128 30 C142 36, 156 34, 166 26 C153 20, 140 22, 128 30 Z"
      stroke="#C5A267"
      strokeWidth="1.1"
    />
    <circle cx="68" cy="30" r="2.2" stroke="#C5A267" strokeWidth="1" />
    <circle cx="106" cy="18" r="1.8" stroke="#C5A267" strokeWidth="1" />
    <circle cx="144" cy="46" r="2" stroke="#C5A267" strokeWidth="1" />
  </svg>
);

const PhilosophyIcon = () => (
  <svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
    <path
      d="M32 37 C32 27, 32 19, 32 13"
      stroke="#C59A4B"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
    <path
      d="M32 24 C23 23, 18 16, 19 9 C27 9, 32 15, 32 24 Z"
      stroke="#143420"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
    <path
      d="M32 20 C39 11, 47 9, 53 12 C51 20, 43 24, 32 20 Z"
      stroke="#143420"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
    <path
      d="M10 43 C15 39, 20 38, 25 40 L34 43 C37 44, 37 48, 33 48 L25 47"
      stroke="#143420"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M16 49 L29 53 C34 54, 40 52, 47 47 L53 42 C55 40, 52 36, 48 38 L37 45"
      stroke="#143420"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M21 37 C26 35, 38 35, 43 37"
      stroke="#C59A4B"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
  </svg>
);

const ApproachIcon = () => (
  <svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
    <path
      d="M38 25 L48 11 C49.5 9, 52.5 11, 51 13 L42 26"
      stroke="#143420"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M15 28 H49 C49 41, 42 48, 32 48 C22 48, 15 41, 15 28 Z"
      stroke="#143420"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
    <path
      d="M13 28 H51"
      stroke="#143420"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
    <path
      d="M23 52 H41"
      stroke="#143420"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
    <circle cx="44" cy="44" r="3.2" stroke="#C59A4B" strokeWidth="1.6" />
    <path
      d="M44 37 C46 37, 47 39.5, 44 41 C41 39.5, 42 37, 44 37 Z M44 47 C47 48.5, 46 51, 44 51 C42 51, 41 48.5, 44 47 Z M37 44 C37 42, 39.5 41, 41 44 C39.5 47, 37 46, 37 44 Z M47 44 C48.5 41, 51 42, 51 44 C51 46, 48.5 47, 47 44 Z"
      stroke="#C59A4B"
      strokeWidth="1.4"
      strokeLinejoin="round"
    />
    <path
      d="M29 13 L30.2 16.3 L33.5 17.5 L30.2 18.7 L29 22 L27.8 18.7 L24.5 17.5 L27.8 16.3 Z"
      stroke="#C59A4B"
      strokeWidth="1.4"
      strokeLinejoin="round"
    />
  </svg>
);

const focusAreas = [
  {
    num: '01',
    title: 'Joint health and mobility',
    icon: (
      <svg viewBox="0 0 40 40" fill="none" aria-hidden="true">
        <path
          d="M24 7 C22 10, 20 13, 18.5 15 C16.5 14, 14 14.5, 13 16.5 C12 18.5, 13 21, 15 21.5"
          stroke="#143420"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M29 12 C26.5 14.5, 24 16.5, 22 18 C24 19.5, 25 22, 23 23.5"
          stroke="#143420"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M11 28 C13.5 25.5, 16 23.5, 18 22 C16 20.5, 15 18, 17 16.5"
          stroke="#143420"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M16 33 C18 30, 20 27, 21.5 25 C23.5 26, 26 25.5, 27 23.5 C28 21.5, 27 19, 25 18.5"
          stroke="#143420"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M10 15 L12.5 16.5 M11.5 11.5 L14 13.5 M27.5 27.5 L30 29 M26 24.5 L28.5 26"
          stroke="#C59A4B"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </svg>
    )
  },
  {
    num: '02',
    title: 'Immunity and seasonal wellness',
    icon: (
      <svg viewBox="0 0 40 40" fill="none" aria-hidden="true">
        <path
          d="M20 7 L31 11.5 V20 C31 27, 26 31.5, 20 34 C14 31.5, 9 27, 9 20 V11.5 L20 7 Z"
          stroke="#143420"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <circle cx="20" cy="20" r="4.2" stroke="#C59A4B" strokeWidth="1.6" />
        <path
          d="M20 12.5 V14 M20 26 V27.5 M12.5 20 H14 M26 20 H27.5 M14.8 14.8 L15.9 15.9 M24.1 24.1 L25.2 25.2 M25.2 14.8 L24.1 15.9 M15.9 24.1 L14.8 25.2"
          stroke="#C59A4B"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    )
  },
  {
    num: '03',
    title: 'Digestive health',
    icon: (
      <svg viewBox="0 0 40 40" fill="none" aria-hidden="true">
        <path
          d="M17 7 V13 C17 16, 11 16.5, 11 23 C11 29.5, 15.5 33, 21 32 C26.5 31, 29 26.5, 29 21.5 C29 17.5, 26 14.5, 22.5 14.5 C21 14.5, 20 13.5, 20 12 V7"
          stroke="#143420"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M23 26 C23 21.5, 26.5 18.5, 31 19 C30.5 23.5, 27.5 26.5, 23 26 Z"
          stroke="#C59A4B"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M23 26 L28 21.5"
          stroke="#C59A4B"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
      </svg>
    )
  },
  {
    num: '04',
    title: 'Muscle recovery and fitness support',
    icon: (
      <svg viewBox="0 0 40 40" fill="none" aria-hidden="true">
        <path
          d="M11 26 C11 20, 12.5 14, 15 11 C17 9, 20 9.5, 20.5 12 C21 13.5, 19.5 15, 18 15.5 C16.5 16, 16 17.5, 16.5 19"
          stroke="#143420"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M16.5 19 C19.5 17.5, 24.5 18.5, 26.5 21.5 C29 25, 27.5 29.5, 23 30.5 H14 C11.8 30.5, 11 28.5, 11 26"
          stroke="#143420"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M20 22.5 C21.8 21.8, 24 22.6, 24.5 24.5"
          stroke="#C59A4B"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    )
  },
  {
    num: '05',
    title: 'Overall physical and cognitive wellness',
    icon: (
      <svg viewBox="0 0 40 40" fill="none" aria-hidden="true">
        <path
          d="M16 33 V29.5 C12 28, 10 24.2, 10 20 C10 13.8, 14.8 9, 21 9 C26.2 9, 30 12.4, 30.5 17 L32.5 21 L30 22 C29.8 25.5, 28 27.5, 25 27.5 H23.5 V33"
          stroke="#143420"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M19.5 13 L20.6 16 L23.5 17.1 L20.6 18.2 L19.5 21.2 L18.4 18.2 L15.5 17.1 L18.4 16 Z"
          stroke="#C59A4B"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        <path
          d="M25.5 11.5 L26.1 13.1 L27.7 13.7 L26.1 14.3 L25.5 15.9 L24.9 14.3 L23.3 13.7 L24.9 13.1 Z"
          stroke="#C59A4B"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
      </svg>
    )
  }
];

const faqItems = [
  {
    q: 'What is Golden Elixir?',
    a: 'Golden Elixir is RV Nutrifoods’ natural curcumin wellness supplement crafted in convenient single-serve 2 g sachets.'
  },
  {
    q: 'What ingredients does it contain?',
    a: 'Turmeric extract (with 95% curcumin sourced from Meghalaya), ginger, black pepper, cardamom and cinnamon.'
  },
  {
    q: 'How do I prepare Golden Elixir?',
    a: 'Open one 2 g sachet, mix into 150 ml hot water or warm milk, stir well and enjoy.'
  },
  {
    q: 'How many sachets are included?',
    a: 'Each box includes 30 sachets × 2 g (60 g net weight).'
  },
  {
    q: 'Who can consume Golden Elixir?',
    a: 'Suitable for individuals above 5 years, with age-appropriate dosage. Pregnant women must consult their doctor first.'
  }
];

const AboutContact = () => {
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  return (
    <main className="about-contact-page" style={{ minHeight: '100vh', backgroundColor: '#FFF0DB', color: '#242824' }}>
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
            background: 'linear-gradient(to right, rgba(241, 225, 201, 0.88) 0%, rgba(241, 225, 201, 0.58) 38%, rgba(241, 225, 201, 0) 68%)',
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

      {/* Our Story, Philosophy, Approach & Focus Areas */}
      <section style={{ padding: '4rem 0', backgroundColor: '#FFF0DB' }}>
        <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: '3.5rem' }}>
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
            <div style={{ borderRadius: '16px', overflow: 'hidden', aspectRatio: '4 / 3', backgroundColor: '#E5D3B8' }}>
              <img
                src="/ingredients/natural-spices.webp"
                alt="Botanical spices"
                loading="lazy"
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <span style={{ fontFamily: '"Space Grotesk", sans-serif', fontSize: '13px', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#9C7E3B' }}>
                OUR STORY
              </span>
              <h2 style={{ fontFamily: '"Cairo", sans-serif', fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', fontWeight: 600, color: '#143420', margin: 0, lineHeight: 1.15 }}>
                Everyday Botanical Wellness
              </h2>
              <p style={{ fontSize: '1.05rem', color: '#242824', lineHeight: 1.65, margin: 0 }}>
                RV Nutrifoods brings botanical ingredients into convenient everyday wellness routines.
              </p>
              <p style={{ fontSize: '1.05rem', color: '#242824', lineHeight: 1.65, margin: 0 }}>
                RV Nutrifoods aims to promote natural nutrition and holistic wellness through everyday consumption.
              </p>
            </div>
          </motion.div>

          {/* Our Philosophy & Approach */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65 }}
            className="about-pillars-grid"
          >
            <article className="about-pillar-card">
              <BotanicalSprig className="about-sprig about-sprig--bl" />
              <div className="about-pillar-content">
                <div className="about-pillar-copy">
                  <span className="about-card-eyebrow">OUR PHILOSOPHY</span>
                  <h3 className="about-pillar-title">Simplicity First</h3>
                  <p className="about-pillar-desc">
                    Inspired by nature, focused on simplicity.
                  </p>
                </div>
                <div className="about-pillar-icon">
                  <PhilosophyIcon />
                </div>
              </div>
            </article>

            <article className="about-pillar-card">
              <BotanicalSprig className="about-sprig about-sprig--tr" />
              <div className="about-pillar-content">
                <div className="about-pillar-copy">
                  <span className="about-card-eyebrow">OUR APPROACH</span>
                  <h3 className="about-pillar-title">Thoughtful Formulations</h3>
                  <p className="about-pillar-desc">
                    Thoughtfully selected ingredients, convenient formulations and everyday wellness.
                  </p>
                </div>
                <div className="about-pillar-icon">
                  <ApproachIcon />
                </div>
              </div>
            </article>
          </motion.div>

          {/* Focus Areas */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65 }}
            className="about-focus-card"
          >
            <BotanicalSprig className="about-sprig about-sprig--tr about-sprig--lg" />
            <BotanicalSprig className="about-sprig about-sprig--bl about-sprig--sm" />
            <div className="about-focus-inner">
              <span className="about-card-eyebrow">FOCUS AREAS</span>
              <h2 className="about-focus-heading">Supporting Everyday Wellness</h2>
              <ul className="about-focus-grid">
                {focusAreas.map((area) => (
                  <li key={area.num} className="about-focus-tile">
                    <div className="about-focus-tile-top">
                      <span className="about-focus-tile-num">{area.num}</span>
                      <span className="about-focus-tile-icon">{area.icon}</span>
                    </div>
                    <span className="about-focus-tile-label">{area.title}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* FAQs */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65 }}
            style={{
              backgroundColor: '#FBF5EC',
              border: '1px solid rgba(20, 52, 32, 0.12)',
              borderRadius: '16px',
              padding: 'clamp(1.75rem, 3.5vw, 2.75rem)'
            }}
          >
            <span
              style={{
                fontFamily: '"Space Grotesk", sans-serif',
                fontSize: '13px',
                fontWeight: 600,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: '#9C7E3B',
                display: 'block',
                marginBottom: '0.6rem'
              }}
            >
              FAQS
            </span>
            <h2
              style={{
                fontFamily: '"Cairo", sans-serif',
                fontSize: 'clamp(1.6rem, 2.8vw, 2.15rem)',
                fontWeight: 600,
                color: '#143420',
                margin: '0 0 1.5rem 0',
                lineHeight: 1.15
              }}
            >
              Frequently Asked Questions
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {faqItems.map((item, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div
                    key={item.q}
                    style={{
                      backgroundColor: '#FFF0DB',
                      border: '1px solid rgba(20, 52, 32, 0.12)',
                      borderRadius: '12px',
                      overflow: 'hidden'
                    }}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      style={{
                        width: '100%',
                        background: 'none',
                        border: 'none',
                        padding: '1.1rem 1.25rem',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '1rem',
                        textAlign: 'left',
                        cursor: 'pointer',
                        color: '#143420',
                        fontFamily: '"Inter", sans-serif',
                        fontWeight: 600,
                        fontSize: '1rem'
                      }}
                    >
                      <span>{item.q}</span>
                      <span style={{ color: '#9C7E3B', flexShrink: 0, display: 'flex' }}>
                        {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                      </span>
                    </button>
                    {isOpen && (
                      <div
                        style={{
                          padding: '0 1.25rem 1.15rem 1.25rem',
                          color: '#242824',
                          fontSize: '0.96rem',
                          lineHeight: 1.6
                        }}
                      >
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Product */}
      <section style={{ padding: '3.5rem 0 4rem 0', backgroundColor: '#FFF0DB' }}>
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
              width: '100%'
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '1rem' }}>
              <span style={{ fontFamily: '"Space Grotesk", sans-serif', fontSize: '13px', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#9C7E3B' }}>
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

            <div style={{ borderRadius: '16px', overflow: 'hidden', aspectRatio: '5 / 4', backgroundColor: '#FBF5EC' }}>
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
