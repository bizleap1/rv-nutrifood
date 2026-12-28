import { Link } from 'react-router-dom';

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
          <div className="ritual-video-wrap">
            <video
              className="ritual-video"
              src="/videos/rv_prep.mp4"
              poster="/videos/rv_prep_poster.webp"
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              aria-label="Golden Elixir preparation ritual video"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default CommitmentSection;
