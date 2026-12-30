import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      setStatus('error');
      return;
    }
    setStatus('success');
    setEmail('');
    setTimeout(() => setStatus('idle'), 4000);
  };

  return (
    <footer className="footer">
      <div className="container footer-grid">
        {/* Left: Brand & Newsletter */}
        <div className="footer-brand">
          <Link
            to="/"
            aria-label="RV Nutrifoods home"
            style={{
              display: 'inline-block',
              marginBottom: '0.75rem',
              textDecoration: 'none',
              background: 'transparent'
            }}
          >
            <img
              src="/brand/rv-logo.png"
              alt="RV Nutrifoods"
              style={{
                height: '58px',
                width: 'auto',
                objectFit: 'contain',
                display: 'block',
                filter: 'brightness(0) invert(1)'
              }}
            />
          </Link>
          <p style={{ color: 'rgba(250, 249, 245, 0.88)', fontSize: '1.05rem', margin: '0', lineHeight: 1.55, maxWidth: '340px' }}>
            Rooted in nature. Made for wellness.
          </p>

          <div className="footer-socials" aria-label="Social media">
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="RV Nutrifoods on Instagram"
              className="footer-social-link"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </a>
            <a
              href="https://www.facebook.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="RV Nutrifoods on Facebook"
              className="footer-social-link"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
              </svg>
            </a>
          </div>

          <div className="footer-newsletter" id="newsletter">
            <h3 style={{ fontSize: '1.25rem', marginBottom: '0.4rem', fontWeight: 500, color: '#FAF9F5' }}>Stay in the loop.</h3>
            <p style={{ fontSize: '0.9rem', marginBottom: '1rem', color: 'rgba(250, 249, 245, 0.72)', maxWidth: '340px', lineHeight: 1.5 }}>
              Be the first to discover our latest products and updates.
            </p>
            <form onSubmit={handleSubmit} className="newsletter-form-premium" style={{ maxWidth: '360px' }}>
              <input
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => { setEmail(e.target.value); setStatus('idle'); }}
                className={status === 'error' ? 'input-error' : ''}
              />
              <button type="submit" aria-label="Submit Email">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </button>
            </form>
            {status === 'success' && (
              <p className="form-feedback success" style={{ color: '#B99A55', marginTop: '0.75rem', fontSize: '0.85rem' }}>Thank you for subscribing.</p>
            )}
            {status === 'error' && (
              <p className="form-feedback error" style={{ color: '#FAF9F5', marginTop: '0.75rem', fontSize: '0.85rem' }}>Please enter a valid email address.</p>
            )}
          </div>
        </div>

        {/* Right: Structured 3-Column Navigation */}
        <div
          className="footer-right-section"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
            gap: 'clamp(1.5rem, 3vw, 3rem)',
            paddingTop: '0.5rem'
          }}
        >
          <div className="footer-links">
            <h4>SHOP</h4>
            <ul>
              <li><Link to="/shop">All Products</Link></li>
              <li><Link to="/product/1">Golden Elixir</Link></li>
            </ul>
          </div>

          <div className="footer-links">
            <h4>DISCOVER</h4>
            <ul>
              <li><Link to="/about-contact">About Us</Link></li>
              <li><Link to="/science">Ingredients</Link></li>
              <li><Link to="/#commitment">The Golden Ritual</Link></li>
              <li><Link to="/about-contact">Contact Us</Link></li>
            </ul>
          </div>

          <div className="footer-links">
            <h4>SUPPORT</h4>
            <ul>
              <li><Link to="/legal?doc=privacy">Privacy Policy</Link></li>
              <li><Link to="/legal?doc=terms">Terms &amp; Conditions</Link></li>
              <li><Link to="/legal?doc=shipping">Shipping &amp; Returns</Link></li>
            </ul>
          </div>
        </div>
      </div>

      <div className="container footer-bottom" style={{ borderTop: '1px solid rgba(185, 154, 85, 0.22)', paddingTop: '1.5rem' }}>
        <div className="footer-meta" style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <p className="footer-copyright" style={{ color: 'rgba(250, 249, 245, 0.72)', margin: 0, fontSize: '0.85rem' }}>
            &copy; 2026 RV Nutrifoods. All rights reserved.
          </p>
          <p style={{ color: '#B99A55', margin: 0, fontSize: '0.8rem', letterSpacing: '0.08em', textTransform: 'uppercase', fontWeight: 500 }}>
            Golden Elixir · Enriched with Natural Curcumin
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
