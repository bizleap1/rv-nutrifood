import { Link } from 'react-router-dom';

const ritualSteps = [
  { step: '01', title: 'Tear', desc: '1 sachet, 2 g' },
  { step: '02', title: 'Pour', desc: '150 ml hot milk or water' },
  { step: '03', title: 'Stir', desc: 'no sugar or sweetener' },
  { step: '04', title: 'Sip', desc: 'enjoy warm' }
];

const CommitmentSection = () => {
  return (
    <section className="commitment-section" id="commitment">
      <div className="commitment-container container">
        <div className="commitment-left">
          <div className="ritual-sticky-heading">
            <span className="hero-eyebrow" style={{ color: '#9C7E3B', display: 'block', marginBottom: '0.85rem', fontSize: '13px', letterSpacing: '0.1em', fontWeight: 600 }}>
              THE GOLDEN RITUAL
            </span>
            <h2>Four simple steps.<br />One golden ritual.</h2>
            <p style={{ color: '#242824', fontSize: '1rem', lineHeight: '1.6', margin: '0.85rem 0 1.4rem 0', opacity: 0.9 }}>
              Your daily wellness, made simple.
            </p>

            <ol className="commitment-steps-list">
              {ritualSteps.map((s) => (
                <li key={s.step} className="commitment-step-item">
                  <span className="commitment-step-num">{s.step}</span>
                  <div className="commitment-step-copy">
                    <strong>{s.title}</strong>
                    <span>{s.desc}</span>
                  </div>
                </li>
              ))}
            </ol>

            <Link
              to="/product/1"
              className="btn hero-btn core-hero-btn"
              style={{
                fontFamily: '"Cairo", "Inter", sans-serif',
                fontWeight: 600,
                fontSize: '15px',
                display: 'inline-block',
                textAlign: 'center',
                backgroundColor: '#143420',
                color: '#FFFFFF',
                border: '1px solid #143420',
                borderRadius: '6px',
                padding: '0.75rem 1.45rem',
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
