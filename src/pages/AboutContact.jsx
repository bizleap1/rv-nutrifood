import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, ArrowRight, MapPin, Leaf, Clock, Sparkles } from 'lucide-react';

const DropBowlIcon = () => (
  <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
    <path
      d="M24 7 C24 7, 15 17.5, 15 24 C15 29, 19 33, 24 33 C29 33, 33 29, 33 24 C33 17.5, 24 7, 24 7 Z"
      stroke="#143420"
      strokeWidth="2.1"
      strokeLinejoin="round"
    />
    <path
      d="M9 24 H39 C39 32.8, 32.3 39.5, 24 39.5 C15.7 39.5, 9 32.8, 9 24 Z"
      stroke="#143420"
      strokeWidth="2.1"
      strokeLinejoin="round"
    />
    <path
      d="M19.5 24.5 C19.5 26.8, 21.4 28.5, 23.5 28.5"
      stroke="#C59A4B"
      strokeWidth="1.9"
      strokeLinecap="round"
    />
  </svg>
);

const focusAreas = [
  {
    num: '01',
    title: 'Joint Health',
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
    title: 'Seasonal Immunity',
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
    title: 'Digestive Health',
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
    title: 'Muscle & Recovery',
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
    title: 'Cognitive Wellness',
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

const faqCategories = ['All', 'Product', 'Ingredients', 'Usage'];

const faqItems = [
  {
    num: '01',
    category: 'Product',
    q: 'What is Golden Elixir?',
    a: 'Golden Elixir is RV Nutrifoods’ natural curcumin wellness supplement crafted in convenient single-serve 2 g sachets.'
  },
  {
    num: '02',
    category: 'Ingredients',
    q: 'What ingredients does it contain?',
    a: 'Turmeric extract (with 95% curcumin sourced from Meghalaya), ginger, black pepper, cardamom and cinnamon.'
  },
  {
    num: '03',
    category: 'Usage',
    q: 'How do I prepare Golden Elixir?',
    a: 'Open one 2 g sachet, mix into 150 ml hot water or warm milk, stir well and enjoy.'
  },
  {
    num: '04',
    category: 'Product',
    q: 'How many sachets are included?',
    a: 'Each box includes 30 sachets × 2 g (60 g net weight).'
  },
  {
    num: '05',
    category: 'Usage',
    q: 'Who can consume Golden Elixir?',
    a: 'Suitable for individuals above 5 years, with age-appropriate dosage. Pregnant women must consult their doctor first.'
  }
];

const aboutHighlights = [
  {
    title: 'Meghalaya Sourced',
    desc: 'Curcumin extracted from turmeric grown in Meghalaya, crafted for purity and natural potency.',
    icon: Leaf
  },
  {
    title: 'Pure & Thoughtful',
    desc: 'Simple, clean formulations made with thoughtfully selected botanical ingredients for daily care.',
    icon: Sparkles
  },
  {
    title: 'Everyday Ritual',
    desc: 'Convenient single-serve 2 g sachets that blend into hot water or milk in moments.',
    icon: Clock
  }
];

const AboutContact = () => {
  const [openFaqNum, setOpenFaqNum] = useState('01');
  const [activeFaqCat, setActiveFaqCat] = useState('All');

  const filteredFaqs =
    activeFaqCat === 'All'
      ? faqItems
      : faqItems.filter((item) => item.category === activeFaqCat);

  return (
    <main className="about-contact-page" style={{ minHeight: '100vh', backgroundColor: '#FFF0DB', color: '#242824' }}>
      {/* Full-Width Light Botanical Hero Banner */}
      <section className="hero about-hero">
        <img
          src="/products/about-hero.jpg"
          alt="RV Nutrifoods natural botanical spices"
          className="hero-bg-image"
        />
        <div
          aria-hidden="true"
          className="about-hero-scrim"
        />
        <div className="container hero-container about-hero-container">
          <div className="hero-content">
            <motion.div
              className="hero-text-block"
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <span className="about-hero-eyebrow">ABOUT RV NUTRIFOODS</span>
              <h1 className="about-hero-title">
                Rooted in nature.<br />Driven by purpose.
              </h1>
              <div className="about-hero-rule" aria-hidden="true" />
              <p className="about-hero-desc">
                RV Nutrifoods brings botanical ingredients into convenient everyday wellness routines.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Overlapping Deep-Green Highlights Bar */}
      <div className="about-strip-wrap">
        <div className="container">
          <div className="about-strip">
            <div className="about-strip-item">
              <span className="about-strip-icon" aria-hidden="true">
                <MapPin size={19} />
              </span>
              <span>Sourced from Meghalaya</span>
            </div>
            <div className="about-strip-item">
              <span className="about-strip-icon" aria-hidden="true">
                <Leaf size={19} />
              </span>
              <span>95% Natural Curcumin</span>
            </div>
            <div className="about-strip-item">
              <span className="about-strip-icon" aria-hidden="true">
                <Clock size={19} />
              </span>
              <span>2 g Single-Serve Sachet</span>
            </div>
          </div>
        </div>
      </div>

      {/* Small Editorial Promise Banner: Energize Your Essence with Nutrients */}
      <section className="about-essence-band">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5 }}
            className="about-essence-card"
          >
            <div className="about-essence-left">
              <span className="about-essence-eyebrow">OUR PROMISE</span>
              <h2 className="about-essence-heading">
                Energize Your Essence <span className="about-essence-gold">with Nutrients.</span>
              </h2>
              <p className="about-essence-desc">
                Natural botanical nutrition crafted for your everyday wellness ritual.
              </p>
            </div>
            <Link to="/shop" className="about-essence-btn">
              Explore Products
              <ArrowRight size={16} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* 3-Column Feature Cards + Our Story + Philosophy/Approach + Focus + FAQs */}
      <section className="about-body-section">
        <div className="container about-body-stack">
          {/* 3-Column Centered Icon Cards */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.55 }}
            className="about-highlights-grid"
          >
            {aboutHighlights.map((item) => {
              const Icon = item.icon;
              return (
                <article key={item.title} className="about-highlight-card">
                  <span className="about-highlight-circle" aria-hidden="true">
                    <Icon size={22} />
                  </span>
                  <h3 className="about-highlight-title">{item.title}</h3>
                  <p className="about-highlight-desc">{item.desc}</p>
                </article>
              );
            })}
          </motion.div>

          {/* Our Story with Offset Tilted Frame */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65 }}
            className="about-story-grid"
          >
            <div className="about-story-media">
              <span className="about-story-frame-back" aria-hidden="true" />
              <span className="about-story-frame-accent" aria-hidden="true" />
              <div className="about-story-photo-wrap">
                <img
                  src="/ingredients/natural-spices.webp"
                  alt="Botanical spices"
                  loading="lazy"
                  className="about-story-photo"
                />
              </div>
            </div>
            <div className="about-story-copy">
              <span className="about-card-eyebrow">OUR STORY</span>
              <h2 className="about-story-heading">Everyday Botanical Wellness</h2>
              <p className="about-story-text">
                RV Nutrifoods brings botanical ingredients into convenient everyday wellness routines. Rooted in tradition and crafted for modern life, every sachet makes holistic care effortless.
              </p>
              <p className="about-story-text">
                RV Nutrifoods aims to promote natural nutrition and holistic wellness through everyday consumption — energizing your essence with nutrients sourced thoughtfully from nature.
              </p>
              <Link to="/shop" className="about-hero-btn-primary about-story-cta">
                Explore Our Products
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Simplicity First + Organic Wave + Floating Sachet Blob + Focus Areas */}
      <section className="simplicity-showcase">
        <div className="simplicity-top">
          <svg
            className="simplicity-blob simplicity-blob--tr"
            viewBox="0 0 420 380"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M 155 48 C 228 16, 336 28, 378 104 C 418 178, 392 276, 318 322 C 244 368, 152 338, 108 268 C 66 200, 72 86, 155 48 Z"
              fill="url(#simplicityWaveGold)"
            />
            <defs>
              <linearGradient id="simplicityWaveGold" x1="110" y1="40" x2="365" y2="330" gradientUnits="userSpaceOnUse">
                <stop stopColor="#E6C995" stopOpacity="0.4" />
                <stop offset="1" stopColor="#F5E1BE" stopOpacity="0.16" />
              </linearGradient>
            </defs>
          </svg>
          <svg
            className="simplicity-blob simplicity-blob--bl"
            viewBox="0 0 360 320"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M 60 88 C 122 36, 224 46, 276 112 C 328 178, 316 254, 246 282 C 176 310, 78 292, 42 228 C 12 174, 18 124, 60 88 Z"
              fill="url(#simplicityWaveCream)"
            />
            <defs>
              <linearGradient id="simplicityWaveCream" x1="30" y1="80" x2="290" y2="280" gradientUnits="userSpaceOnUse">
                <stop stopColor="#E6C995" stopOpacity="0.32" />
                <stop offset="1" stopColor="#F5E1BE" stopOpacity="0.12" />
              </linearGradient>
            </defs>
          </svg>

          <div className="container simplicity-top-inner">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.65 }}
              className="simplicity-grid"
            >
              <div className="simplicity-photo-frame">
                <img
                  src="/products/simplicity-ritual.jpg"
                  alt="Warm morning golden herbal tea ritual"
                  loading="lazy"
                  className="simplicity-photo"
                />
              </div>

              <div className="simplicity-copy">
                <span className="simplicity-icon" aria-hidden="true">
                  <DropBowlIcon />
                </span>
                <h2 className="simplicity-heading">Simplicity First</h2>
                <p className="simplicity-tagline">
                  Thoughtful Formulations. Everyday Wellness.
                </p>
                <p className="simplicity-sub">
                  Inspired by nature, focused on simplicity.
                </p>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Lower Focus Areas Band with Floating Organic Sachet Blob */}
        <div className="simplicity-focus-band">
          <div className="container simplicity-focus-container">
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6 }}
              className="simplicity-sachet-blob"
            >
              <img
                src="/products/golden-elixir-sachets.webp"
                alt="Golden Elixir sachets"
                loading="lazy"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6 }}
              className="simplicity-focus-header"
            >
              <span className="about-card-eyebrow">FOCUS AREAS</span>
              <h2 className="simplicity-focus-heading">Supporting Everyday Wellness</h2>
            </motion.div>

            <ul className="simplicity-focus-row">
              {focusAreas.map((area, idx) => (
                <motion.li
                  key={area.num}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.45, delay: idx * 0.06 }}
                  className="simplicity-focus-item"
                >
                  <span className="simplicity-focus-icon">{area.icon}</span>
                  <span className="simplicity-focus-num">{area.num}</span>
                  <span className="simplicity-focus-label">{area.title}</span>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="about-body-section about-faq-band">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65 }}
            className="about-faq-shell"
          >
            <div className="about-faq-grid">
              {/* Left Intro + Clean Underline Filter Tabs */}
              <div className="about-faq-aside">
                <span className="about-card-eyebrow">FAQS</span>
                <h2 className="about-faq-heading">Frequently Asked Questions</h2>
                <p className="about-faq-sub">
                  Quick answers about Golden Elixir, our Meghalaya-sourced botanicals, and everyday preparation.
                </p>

                <div className="about-faq-filters" role="tablist" aria-label="Filter FAQs">
                  {faqCategories.map((cat) => {
                    const isActive = activeFaqCat === cat;
                    return (
                      <button
                        key={cat}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        className={`about-faq-pill ${isActive ? 'is-active' : ''}`}
                        onClick={() => {
                          setActiveFaqCat(cat);
                          const nextList =
                            cat === 'All'
                              ? faqItems
                              : faqItems.filter((i) => i.category === cat);
                          setOpenFaqNum(nextList[0]?.num || null);
                        }}
                      >
                        {cat}
                      </button>
                    );
                  })}
                </div>

                <Link to="/science" className="about-faq-cta-inline">
                  Explore Ingredients
                  <ArrowRight size={15} />
                </Link>
              </div>

              {/* Right Interactive Accordion */}
              <div className="about-faq-list">
                <AnimatePresence mode="popLayout" initial={false}>
                  {filteredFaqs.map((item) => {
                    const isOpen = openFaqNum === item.num;
                    return (
                      <motion.div
                        key={item.num}
                        layout
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.25 }}
                        className={`about-faq-item ${isOpen ? 'is-open' : ''}`}
                      >
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          className="about-faq-trigger"
                          onClick={() => setOpenFaqNum(isOpen ? null : item.num)}
                        >
                          <span className="about-faq-num">{item.num}</span>
                          <span className="about-faq-q-wrap">
                            <span className="about-faq-tag">{item.category}</span>
                            <span className="about-faq-question">{item.q}</span>
                          </span>
                          <span className="about-faq-icon" aria-hidden="true">
                            <Plus size={16} />
                          </span>
                        </button>

                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                              style={{ overflow: 'hidden' }}
                            >
                              <div className="about-faq-answer">{item.a}</div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
};

export default AboutContact;
