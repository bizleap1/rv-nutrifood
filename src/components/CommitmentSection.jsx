import React from 'react';
import { Link } from 'react-router-dom';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

const steps = [
  {
    id: 1,
    step: '01',
    title: 'Open',
    description: 'Take one 2g Golden Elixir sachet.',
    image: '/products/ritual-open.jpg',
    alt: 'Hands tearing open a Golden Elixir sachet'
  },
  {
    id: 2,
    step: '02',
    title: 'Pour',
    description: 'Empty into warm milk or water.',
    image: '/products/ritual-pour.jpg',
    alt: 'Golden turmeric powder pouring into warm milk'
  },
  {
    id: 3,
    step: '03',
    title: 'Stir',
    description: 'Mix well until evenly blended.',
    image: '/products/ritual-stir.jpg',
    alt: 'Teaspoon stirring golden turmeric milk'
  },
  {
    id: 4,
    step: '04',
    title: 'Enjoy',
    description: 'Enjoy your golden wellness drink.',
    image: '/products/golden-ritual.webp',
    alt: 'Golden Elixir prepared drink'
  }
];

const RitualStepCard = ({ item }) => {
  const [ref, isVisible] = useIntersectionObserver({ triggerOnce: true, threshold: 0.12 });

  return (
    <div
      ref={ref}
      className={`ritual-photo-card reveal-up ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="ritual-photo-wrap">
        <img
          src={item.image}
          alt={item.alt}
          loading="lazy"
          className="ritual-photo-img"
        />
      </div>
      <div className="ritual-photo-caption">
        <h3 className="ritual-photo-title">
          <span style={{ color: '#B99A55', marginRight: '0.5rem', fontWeight: 500 }}>{item.step}</span>
          {item.title}
        </h3>
        <p className="ritual-photo-desc">{item.description}</p>
      </div>
    </div>
  );
};

const CommitmentSection = () => {
  return (
    <section className="commitment-section" id="commitment">
      <div className="commitment-container container">
        <div className="commitment-left">
          <div className="ritual-sticky-heading">
            <span className="hero-eyebrow" style={{ color: '#B99A55', display: 'block', marginBottom: '0.85rem', fontSize: '13px', letterSpacing: '0.1em', fontWeight: 500 }}>
              THE GOLDEN RITUAL
            </span>
            <h2>Four simple steps.<br />One golden ritual.</h2>
            <p style={{ color: '#242824', fontSize: '1rem', lineHeight: '1.6', margin: '1rem 0 1.75rem 0', opacity: 0.9 }}>
              Your daily wellness, made simple.
            </p>
            <Link
              to="/product/1"
              className="btn hero-btn core-hero-btn"
              style={{
                fontFamily: '"Space Grotesk", sans-serif',
                fontWeight: 600,
                fontSize: '16px',
                display: 'inline-block',
                textAlign: 'center',
                backgroundColor: '#143420',
                color: '#FFFFFF',
                border: '1px solid #143420',
                borderRadius: '6px',
                padding: '0.75rem 1.35rem',
                boxShadow: 'none',
                textDecoration: 'none',
                transition: 'all 0.2s ease'
              }}
            >
              SHOP GOLDEN ELIXIR
            </Link>
          </div>
        </div>
        <div className="commitment-right">
          {steps.map(item => (
            <RitualStepCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default CommitmentSection;
