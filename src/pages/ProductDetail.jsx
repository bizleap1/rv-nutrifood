import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  ArrowLeft,
  Plus,
  Minus,
  ShoppingBag,
  Check,
  CheckCircle2,
  Info,
  RefreshCw,
  Sparkles,
  Package,
  Leaf,
  ChevronDown
} from 'lucide-react';
import { motion } from 'framer-motion';
import { AppContext } from '../context/AppContext';

const goldenElixirGallery = [
  { src: '/products/golden-elixir-box.webp', alt: 'Golden Elixir Box' },
  { src: '/products/golden-elixir-sachets.webp', alt: 'Golden Elixir 2g Sachets' },
  { src: '/products/golden-elixir-hero.webp', alt: 'Golden Elixir Hero Display' }
];

const goldenElixirFaqs = [
  {
    q: 'What is Golden Elixir?',
    a: 'Golden Elixir is RV Nutrifoods’ natural curcumin wellness supplement crafted in convenient single-serve 2g sachets.'
  },
  {
    q: 'What ingredients does it contain?',
    a: 'Turmeric extract (with 95% curcumin), ginger, black pepper, cardamom and cinnamon.'
  },
  {
    q: 'How do I prepare Golden Elixir?',
    a: 'Open one sachet, add to warm milk or water, stir well and enjoy.'
  },
  {
    q: 'How many sachets are included?',
    a: 'Each box includes 30 sachets × 2g (60g net weight).'
  }
];

const productMetaById = {
  1: {
    eyebrow: 'Signature Curcumin Blend',
    stripText: 'Meghalaya Turmeric • 5 Natural Spices • No Added Sugar',
    flavorDot: '#B99A55',
    servingBadge: '30 Sachets',
    servingTag: 'Best Value',
    benefits: [
      'Turmeric extract with 95% natural curcumin',
      'Blended with ginger, pepper, cardamom & cinnamon',
      'Pre-measured 2g sachets for easy daily use'
    ]
  },
  4: {
    eyebrow: 'Daily Curcumin',
    stripText: 'Vegetarian Gummies • Sugar-Free Formula • On-the-Go',
    flavorDot: '#D98A1C',
    servingBadge: '60 Gummies',
    servingTag: 'Daily Pack',
    benefits: [
      'Sugar-free',
      'On-the-go convenience',
      'No preparation or powder to mix'
    ]
  },
  5: {
    eyebrow: 'Hair & Skin Care',
    stripText: 'Vegetarian Gummies • Biotin & Seabuckthorn • Sugar-Free',
    flavorDot: '#E06D3B',
    servingBadge: '60 Gummies',
    servingTag: 'Daily Pack',
    benefits: [
      'Contains biotin and seabuckthorn',
      'Sugar-free formula',
      'Made for your everyday hair & skin care routine'
    ]
  },
  6: {
    eyebrow: 'Digestive Comfort',
    stripText: 'Vegetarian Gummies • No Water Needed • Sugar-Free',
    flavorDot: '#4E825E',
    servingBadge: '60 Gummies',
    servingTag: 'Daily Pack',
    benefits: [
      'Easy to carry',
      'No water needed',
      'Sugar-free chewable option for after meals'
    ]
  },
  7: {
    eyebrow: 'Digestive Comfort',
    stripText: '15 Single-Serve Sachets • Quick to Prepare • Sugar-Free',
    flavorDot: '#2C6A45',
    servingBadge: '15 Sachets',
    servingTag: 'Travel Pack',
    benefits: [
      'Quick to prepare drink mix',
      'Sugar-free formula',
      'Made with your digestive comfort in mind'
    ]
  }
};

const SUBSCRIBE_DISCOUNT = 0.15;

const ProductDetail = () => {
  const { id } = useParams();
  return <ProductDetailView key={id} id={id} />;
};

const ProductDetailView = ({ id }) => {
  const navigate = useNavigate();
  const { products, addCartItem } = useContext(AppContext);

  const product = products.find(p => p.id === parseInt(id, 10)) || products[0];
  const isGoldenElixir = product?.id === 1;
  const meta = productMetaById[product?.id] || productMetaById[1];

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [purchaseType, setPurchaseType] = useState('subscribe');
  const [frequency, setFrequency] = useState('4 weeks');
  const [activeTab, setActiveTab] = useState('overview');
  const [openFaqIndex, setOpenFaqIndex] = useState(null);
  const [addedMessage, setAddedMessage] = useState(false);

  useEffect(() => {
    document.body.classList.remove('theme-core', 'theme-prime', 'theme-dark');
    document.body.classList.add('theme-white');
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [id]);

  if (!product) {
    return (
      <div className="container" style={{ paddingTop: '8rem', paddingBottom: '8rem', textAlign: 'center' }}>
        <h2>Product not found.</h2>
        <Link to="/shop" className="btn btn-primary" style={{ marginTop: '1.5rem' }}>Back to Shop</Link>
      </div>
    );
  }

  const galleryImages = isGoldenElixir
    ? goldenElixirGallery
    : [{ src: product.image, alt: product.name }];

  const secondaryImages = galleryImages.filter((_, idx) => idx !== activeImageIndex);
  const packLabel = product.packSize || product.servings || 'Standard';
  const defaultFlavor = product.flavors?.[0] || 'Original';
  const baseUnitPrice = product.price > 0 ? product.price : 600;
  const subUnitPrice = Math.round(baseUnitPrice * (1 - SUBSCRIBE_DISCOUNT));
  const activeUnitPrice = purchaseType === 'subscribe' ? subUnitPrice : baseUnitPrice;
  const highlights = Array.isArray(product.highlights) ? product.highlights : [];
  const otherProducts = products.filter(p => p.id !== product.id);

  const selectedLabel = purchaseType === 'subscribe'
    ? `${packLabel} · Every ${frequency}`
    : packLabel;

  const handleAddToCart = () => {
    addCartItem({ ...product, price: activeUnitPrice }, quantity, defaultFlavor, selectedLabel);
    setAddedMessage(true);
    setTimeout(() => setAddedMessage(false), 2500);
  };

  const handleBuyNow = () => {
    addCartItem({ ...product, price: activeUnitPrice }, quantity, defaultFlavor, selectedLabel);
    navigate('/checkout');
  };

  const borderColor = '#E6D8C0';
  const accentColor = '#B99A55';

  const productFaqs = isGoldenElixir
    ? goldenElixirFaqs
    : [
        {
          q: `What is ${product.name}?`,
          a: product.description
        },
        ...(product.sugarFree
          ? [
              {
                q: `Is ${product.name} sugar-free?`,
                a: `Yes, ${product.name} is sugar-free.`
              }
            ]
          : []),
        ...(highlights.length > 0
          ? [
              {
                q: 'What are the key highlights?',
                a: highlights.join(', ') + '.'
              }
            ]
          : []),
        {
          q: 'What is the pack size?',
          a: `Each pack includes ${packLabel}.`
        }
      ];

  const availableTabs = isGoldenElixir
    ? [
        { id: 'overview', label: 'Overview' },
        { id: 'ingredients', label: 'Ingredients' },
        { id: 'how-to-use', label: 'How to Use' }
      ]
    : [
        { id: 'overview', label: 'Overview' },
        ...(product.ingredients ? [{ id: 'ingredients', label: 'Ingredients' }] : []),
        { id: 'highlights', label: 'Highlights' }
      ];

  const tabContent = isGoldenElixir
    ? {
        overview: (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', color: '#242824' }}>
            <p style={{ margin: 0 }}>
              Golden Elixir is a natural curcumin wellness supplement by RV Nutrifoods, crafted in pre-measured 2g single-serve sachets (30 sachets per box, 60g net weight).
            </p>
            <p style={{ margin: 0 }}>
              Designed as a simple everyday ritual — no scooping or measuring required.
            </p>
          </div>
        ),
        ingredients: (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', color: '#242824' }}>
            <p style={{ margin: 0, fontWeight: 600, color: '#143420' }}>
              Turmeric extract (95% curcumin), ginger, black pepper, cardamom and cinnamon.
            </p>
          </div>
        ),
        'how-to-use': (
          <p style={{ margin: 0, color: '#242824' }}>
            Open one sachet, add to warm milk or water, stir well and enjoy.
          </p>
        )
      }
    : {
        overview: (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', color: '#242824' }}>
            <p style={{ margin: 0, fontWeight: 600, color: '#143420' }}>
              {product.tagline || product.subtitle}
            </p>
            <p style={{ margin: 0 }}>
              {product.description}
            </p>
          </div>
        ),
        ingredients: product.ingredients ? (
          <p style={{ margin: 0, fontWeight: 600, color: '#143420' }}>
            {product.ingredients}
          </p>
        ) : null,
        highlights: (
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.6rem', color: '#242824' }}>
            {highlights.map(item => (
              <li key={item} style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <CheckCircle2 size={16} color="#143420" style={{ flexShrink: 0 }} />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        )
      };

  return (
    <main className="pdp-page">
      {/* Back Link */}
      <div className="container pdp-back-wrap">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="pdp-back-btn"
        >
          <ArrowLeft size={15} /> Back to Collection
        </button>
      </div>

      {/* 1. SPLIT GALLERY + REFERENCE BUY BOX */}
      <section className="container pdp-top-section pdp-ref-grid">
        {/* Left: Large Rounded Card with Bottom Strip + Secondary Grid */}
        <motion.div
          className="pdp-gallery-col"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
        >
          <div className="pdp-main-card">
            <div className={`pdp-main-image-stage ${isGoldenElixir ? 'is-square' : ''}`}>
              {galleryImages.map((img, idx) => (
                <img
                  key={img.src}
                  src={img.src}
                  alt={img.alt}
                  className={activeImageIndex === idx ? 'is-active' : ''}
                />
              ))}
            </div>
            <div className="pdp-main-strip">
              <span>{meta.stripText}</span>
              <Info size={16} className="pdp-main-strip-icon" aria-hidden="true" />
            </div>
          </div>

          {secondaryImages.length > 0 && (
            <div className="pdp-subgallery-grid">
              {galleryImages.map((img, idx) => {
                if (idx === activeImageIndex) return null;
                return (
                  <button
                    key={img.src}
                    type="button"
                    onClick={() => setActiveImageIndex(idx)}
                    aria-label={`View ${img.alt}`}
                    className="pdp-subgallery-card"
                  >
                    <img src={img.src} alt={img.alt} />
                  </button>
                );
              })}
            </div>
          )}
        </motion.div>

        {/* Right: Structured Buy Box */}
        <div className="pdp-buybox-col">
          {/* Top Eyebrow */}
          <div className="pdp-meta-row">
            <span className="pdp-eyebrow-pill">
              <Leaf size={13} />
              {meta.eyebrow}
            </span>
            {product.sugarFree && (
              <span className="pdp-sugarfree-tag">Sugar-Free</span>
            )}
          </div>

          {/* Product Title */}
          <h1 className="pdp-ref-title">{product.name}</h1>

          {/* Tagline & Description */}
          <p className="pdp-ref-tagline">{product.tagline || product.subtitle}</p>
          <p className="pdp-ref-desc">
            {isGoldenElixir
              ? 'Turmeric extract, ginger, black pepper, cardamom and cinnamon in convenient 2g single-serve sachets.'
              : product.description}
          </p>

          {/* Checkmark Benefits List */}
          <ul className="pdp-benefit-list">
            {meta.benefits.map(line => (
              <li key={line}>
                <CheckCircle2 size={17} strokeWidth={1.9} />
                <span>{line}</span>
              </li>
            ))}
          </ul>

          {/* Variant / Format Row */}
          <div className="pdp-option-group">
            <div className="pdp-option-label">Format</div>
            <div className="pdp-chip-row">
              <span className="pdp-variant-chip is-selected">
                <span
                  className="pdp-variant-dot"
                  style={{ backgroundColor: meta.flavorDot }}
                  aria-hidden="true"
                />
                {defaultFlavor}
              </span>
              {product.sugarFree && (
                <span className="pdp-variant-chip">Sugar-Free</span>
              )}
            </div>
          </div>

          {/* Pack Size Row */}
          <div className="pdp-option-group">
            <div className="pdp-option-label">Pack Size</div>
            <div className="pdp-chip-row">
              <span className="pdp-serving-chip is-selected">
                <span className="pdp-serving-badge">{meta.servingTag}</span>
                {packLabel}
              </span>
            </div>
          </div>

          {/* Frequency / Purchase Option Radio Cards */}
          <div className="pdp-option-group">
            <h3 className="pdp-freq-heading">Purchase Option</h3>

            <div className="pdp-freq-stack">
              {/* Subscribe & Save */}
              <div
                role="radio"
                aria-checked={purchaseType === 'subscribe'}
                tabIndex={0}
                className={`pdp-freq-card ${purchaseType === 'subscribe' ? 'is-active' : ''}`}
                onClick={() => setPurchaseType('subscribe')}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setPurchaseType('subscribe');
                  }
                }}
              >
                <div className="pdp-freq-head">
                  <div className="pdp-freq-title-wrap">
                    <span className="pdp-radio-circle" aria-hidden="true" />
                    <span className="pdp-freq-title">Subscribe &amp; Save</span>
                    <span className="pdp-save-pill">Save 15%</span>
                  </div>
                  <div className="pdp-freq-price-wrap">
                    <span className="pdp-price-strike">₹{baseUnitPrice}</span>
                    <span className="pdp-price-now">₹{subUnitPrice}</span>
                  </div>
                </div>

                <div className="pdp-freq-body" onClick={(e) => e.stopPropagation()}>
                  <div className="pdp-delivery-row">
                    <label htmlFor="pdp-frequency-select">Delivery Every</label>
                    <div className="pdp-select-wrap">
                      <select
                        id="pdp-frequency-select"
                        value={frequency}
                        onChange={(e) => {
                          setPurchaseType('subscribe');
                          setFrequency(e.target.value);
                        }}
                      >
                        <option value="2 weeks">2 weeks</option>
                        <option value="4 weeks">4 weeks</option>
                        <option value="6 weeks">6 weeks</option>
                        <option value="8 weeks">8 weeks</option>
                      </select>
                      <ChevronDown size={14} aria-hidden="true" />
                    </div>
                  </div>
                  <div className="pdp-perks-row">
                    <span><RefreshCw size={12} /> Skip, Pause or Cancel</span>
                    <span><Sparkles size={12} /> Early access to launches</span>
                    <span><Package size={12} /> Regular wellness supply</span>
                  </div>
                </div>
              </div>

              {/* One-Time Purchase */}
              <div
                role="radio"
                aria-checked={purchaseType === 'onetime'}
                tabIndex={0}
                className={`pdp-freq-card is-compact ${purchaseType === 'onetime' ? 'is-active' : ''}`}
                onClick={() => setPurchaseType('onetime')}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setPurchaseType('onetime');
                  }
                }}
              >
                <div className="pdp-freq-head">
                  <div className="pdp-freq-title-wrap">
                    <span className="pdp-radio-circle" aria-hidden="true" />
                    <span className="pdp-freq-title">One-Time Purchase</span>
                  </div>
                  <div className="pdp-freq-price-wrap">
                    <span className="pdp-price-now">₹{baseUnitPrice}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Availability */}
          <div className="pdp-stock-line">
            <span className="pdp-stock-dot" aria-hidden="true" />
            <span>In stock — ready to ship across India</span>
          </div>

          {/* Qty Pill + Full-Width Add to Cart Pill */}
          <div className="pdp-cta-row">
            <div className="pdp-qty-pill">
              <button
                type="button"
                aria-label="Decrease quantity"
                onClick={() => setQuantity(q => Math.max(1, q - 1))}
              >
                <Minus size={15} />
              </button>
              <span>{quantity}</span>
              <button
                type="button"
                aria-label="Increase quantity"
                onClick={() => setQuantity(q => q + 1)}
              >
                <Plus size={15} />
              </button>
            </div>

            <button
              type="button"
              onClick={handleAddToCart}
              className="pdp-add-pill-btn"
            >
              Add to Cart — ₹{(activeUnitPrice * quantity).toLocaleString('en-IN')}
            </button>
          </div>

          <button
            type="button"
            onClick={handleBuyNow}
            className="pdp-buynow-link"
          >
            Buy Now directly →
          </button>

          {addedMessage && (
            <div className="pdp-added-toast">
              <Check size={16} /> Added {quantity} × {product.name} to cart!
            </div>
          )}
        </div>
      </section>

      {/* 2. PRODUCT INFORMATION TABS */}
      <section
        id="how-to-use"
        className="container"
        style={{
          paddingTop: '1.75rem',
          paddingBottom: '2.75rem',
          borderTop: `1px solid ${borderColor}`,
          borderBottom: `1px solid ${borderColor}`
        }}
      >
        <div className="pdp-tabs-container" style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
          {availableTabs.map(tab => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              style={{
                background: 'none',
                border: 'none',
                padding: '0.9rem 0',
                fontSize: '0.88rem',
                fontWeight: '700',
                textTransform: 'uppercase',
                letterSpacing: '0.06em',
                color: activeTab === tab.id ? '#143420' : '#242824',
                opacity: activeTab === tab.id ? 1 : 0.55,
                borderBottom: activeTab === tab.id ? `2px solid ${accentColor}` : '2px solid transparent',
                marginBottom: '-1px',
                cursor: 'pointer',
                transition: 'all 0.2s'
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <div style={{ paddingTop: '1.4rem', lineHeight: '1.6', maxWidth: '760px' }}>
          {tabContent[activeTab] || tabContent.overview}
        </div>
      </section>

      {/* 3. FAQ */}
      <section className="container" style={{ paddingTop: '3.25rem', paddingBottom: '3.25rem', borderBottom: `1px solid ${borderColor}` }}>
        <h2 style={{ fontSize: 'clamp(1.6rem, 3vw, 2rem)', fontWeight: '600', color: '#143420', marginBottom: '1.75rem', letterSpacing: '-0.02em' }}>
          Frequently Asked Questions
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {productFaqs.map((q, i) => (
            <div
              key={q.q}
              onClick={() => setOpenFaqIndex(openFaqIndex === i ? null : i)}
              style={{
                paddingTop: '1.25rem',
                paddingBottom: '1.25rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.6rem',
                cursor: 'pointer',
                borderTop: `1px solid ${borderColor}`
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
                <span style={{ fontWeight: '600', color: '#143420' }}>{q.q}</span>
                <Plus
                  size={18}
                  style={{
                    color: '#143420',
                    opacity: 0.65,
                    transform: openFaqIndex === i ? 'rotate(45deg)' : 'none',
                    transition: 'transform 0.3s ease',
                    flexShrink: 0
                  }}
                />
              </div>
              {openFaqIndex === i && (
                <div style={{ color: '#242824', opacity: 0.85, fontSize: '0.94rem', lineHeight: '1.6' }}>
                  {q.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* 4. EXPLORE MORE PRODUCTS */}
      <section className="container" style={{ paddingTop: '3.25rem', paddingBottom: '4.5rem' }}>
        <h2 style={{ fontSize: 'clamp(1.6rem, 3vw, 2rem)', fontWeight: '600', color: '#143420', marginBottom: '1.75rem', letterSpacing: '-0.02em' }}>
          Explore More Products
        </h2>
        <div className="mobile-stack" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
          {otherProducts.map(item => (
            <div
              key={item.id}
              style={{
                padding: '1.25rem',
                display: 'flex',
                gap: '1.25rem',
                alignItems: 'center',
                backgroundColor: '#FFFBF5',
                border: `1px solid ${borderColor}`,
                borderRadius: '16px'
              }}
            >
              <Link
                to={`/product/${item.id}`}
                style={{
                  width: '112px',
                  height: '112px',
                  backgroundColor: '#F3EEE4',
                  borderRadius: '12px',
                  overflow: 'hidden',
                  flexShrink: 0,
                  border: `1px solid ${borderColor}`,
                  display: 'block'
                }}
              >
                <img
                  src={item.image}
                  alt={item.name}
                  loading="lazy"
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                />
              </Link>
              <div style={{ minWidth: 0 }}>
                <h4 style={{ fontSize: '1.1rem', fontWeight: '700', color: '#143420', margin: '0 0 0.2rem 0' }}>{item.name}</h4>
                <p style={{ opacity: 0.78, fontSize: '0.86rem', color: '#242824', margin: '0 0 0.35rem 0' }}>{item.tagline || item.subtitle}</p>
                <div style={{ fontSize: '0.96rem', fontWeight: '700', color: '#143420', marginBottom: '0.6rem' }}>₹{item.price || 600}</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Link
                    to={`/product/${item.id}`}
                    style={{
                      padding: '0.5rem 1.05rem',
                      backgroundColor: '#143420',
                      color: '#FFFFFF',
                      border: '1px solid #143420',
                      borderRadius: '999px',
                      fontSize: '0.7rem',
                      fontWeight: '700',
                      textTransform: 'uppercase',
                      letterSpacing: '0.05em',
                      textDecoration: 'none'
                    }}
                  >
                    Shop Now
                  </Link>
                  <button
                    type="button"
                    aria-label="Add to Cart"
                    onClick={() => addCartItem(item, 1, item.flavors?.[0] || 'Original', item.packSize || item.servings || 'Standard')}
                    style={{
                      padding: '0.45rem',
                      background: 'transparent',
                      border: '1px solid #143420',
                      borderRadius: '999px',
                      color: '#143420',
                      display: 'inline-flex',
                      cursor: 'pointer'
                    }}
                  >
                    <ShoppingBag size={14} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
};

export default ProductDetail;
