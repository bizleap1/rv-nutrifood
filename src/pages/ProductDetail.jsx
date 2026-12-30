import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Plus, Minus, Leaf, Package, ShoppingBag, Check } from 'lucide-react';
import { motion } from 'framer-motion';
import { AppContext } from '../context/AppContext';

const galleryImages = [
  { src: '/products/golden-elixir-box.webp', alt: 'Golden Elixir Box' },
  { src: '/products/golden-elixir-sachets.webp', alt: 'Golden Elixir 2g Sachets' },
  { src: '/products/golden-elixir-hero.webp', alt: 'Golden Elixir Hero Display' }
];

const upcomingProducts = [
  {
    id: 'upcoming-curcumin-gummies',
    name: 'Curcumin Gummies',
    subtitle: 'RV Nutrifoods',
    image: '/products/curcumin-gummies.jpg'
  },
  {
    id: 'upcoming-seabuckthorn-biotin-gummies',
    name: 'Seabuckthorn Biotin Gummies',
    subtitle: 'RV Nutrifoods',
    image: '/products/seabuckthorn-biotin-gummies.jpg'
  },
  {
    id: 'upcoming-acidity-relief-gummies',
    name: 'Acidity Relief Gummies',
    subtitle: 'RV Nutrifoods',
    image: '/products/acidity-relief-gummies.jpg'
  },
  {
    id: 'upcoming-acidity-relief-powder',
    name: 'Acidity Relief Powder',
    subtitle: 'RV Nutrifoods',
    image: '/products/acidity-relief-powder.jpg'
  }
];

const faqItems = [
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

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { products, addCartItem } = useContext(AppContext);

  const product = products.find(p => p.id === parseInt(id, 10)) || products[0];

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('overview');
  const [openFaqIndex, setOpenFaqIndex] = useState(null);
  const [addedMessage, setAddedMessage] = useState(false);

  useEffect(() => {
    document.body.classList.remove('theme-core', 'theme-prime', 'theme-dark');
    document.body.classList.add('theme-white');
  }, [product]);

  if (!product) {
    return (
      <div className="container" style={{ paddingTop: '8rem', paddingBottom: '8rem', textAlign: 'center' }}>
        <h2>Product not found.</h2>
        <Link to="/shop" className="btn btn-primary" style={{ marginTop: '1.5rem' }}>Back to Shop</Link>
      </div>
    );
  }

  const unitPrice = product.price > 0 ? product.price : 600;

  const handleAddToCart = () => {
    addCartItem({ ...product, price: unitPrice }, quantity, 'Original Spice Blend', '30 Sachets × 2g | 60g');
    setAddedMessage(true);
    setTimeout(() => setAddedMessage(false), 2500);
  };

  const handleBuyNow = () => {
    addCartItem({ ...product, price: unitPrice }, quantity, 'Original Spice Blend', '30 Sachets × 2g | 60g');
    navigate('/checkout');
  };

  const borderColor = '#E9EDE5';
  const accentColor = '#B99A55';

  const tabContent = {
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
  };

  return (
    <main
      className="pdp-page"
      style={{
        paddingTop: 'calc(var(--header-height) + 2rem)',
        minHeight: '100vh',
        background: '#FFF0DB',
        color: '#242824',
        fontFamily: '"Inter", sans-serif'
      }}
    >
      {/* Back Link */}
      <div className="container" style={{ marginBottom: '2rem' }}>
        <button
          onClick={() => navigate(-1)}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            color: '#143420',
            fontWeight: '600',
            fontSize: '0.75rem',
            textTransform: 'uppercase',
            letterSpacing: '0.1em',
            opacity: 0.75,
            padding: 0
          }}
        >
          <ArrowLeft size={16} /> Back to Collection
        </button>
      </div>

      {/* 1. GALLERY + BUY BOX */}
      <section
        className="container pdp-top-section mobile-stack"
        style={{
          display: 'grid',
          gridTemplateColumns: '1.15fr 1fr',
          gap: '4rem',
          alignItems: 'start',
          marginBottom: '4rem'
        }}
      >
        {/* Gallery */}
        <motion.div
          className="pdp-sticky-col"
          style={{ position: 'sticky', top: '110px' }}
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div
            style={{
              backgroundColor: '#FFFFFF',
              borderRadius: '20px',
              overflow: 'hidden',
              border: `1px solid ${borderColor}`,
              aspectRatio: '1 / 1',
              position: 'relative'
            }}
          >
            {galleryImages.map((img, idx) => (
              <img
                key={img.src}
                src={img.src}
                alt={img.alt}
                style={{
                  position: 'absolute',
                  inset: 0,
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  opacity: activeImageIndex === idx ? 1 : 0,
                  transition: 'opacity 0.35s ease',
                  pointerEvents: activeImageIndex === idx ? 'auto' : 'none'
                }}
              />
            ))}
          </div>

          <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
            {galleryImages.map((img, idx) => (
              <button
                key={img.src}
                type="button"
                onClick={() => setActiveImageIndex(idx)}
                aria-label={`View ${img.alt}`}
                style={{
                  width: '84px',
                  height: '84px',
                  borderRadius: '12px',
                  overflow: 'hidden',
                  padding: 0,
                  backgroundColor: '#FFFFFF',
                  border: activeImageIndex === idx ? `2px solid ${accentColor}` : `1px solid ${borderColor}`,
                  cursor: 'pointer',
                  transition: 'border-color 0.2s ease'
                }}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                />
              </button>
            ))}
          </div>
        </motion.div>

        {/* Purchase Info */}
        <div className="pdp-sticky-col" style={{ position: 'sticky', top: '110px' }}>
          <div
            style={{
              display: 'inline-block',
              backgroundColor: '#B99A55',
              color: '#FFFFFF',
              padding: '0.35rem 0.75rem',
              borderRadius: '4px',
              fontSize: '0.75rem',
              fontWeight: '700',
              letterSpacing: '0.06em',
              marginBottom: '1rem',
              textTransform: 'uppercase'
            }}
          >
            30 Sachets × 2g | 60g
          </div>

          <h1
            style={{
              fontFamily: '"Cairo", sans-serif',
              fontSize: 'clamp(2.25rem, 4vw, 3rem)',
              fontWeight: '600',
              color: '#143420',
              letterSpacing: '-0.02em',
              lineHeight: '1.1',
              marginBottom: '0.5rem'
            }}
          >
            Golden Elixir
          </h1>

          <p style={{ fontSize: '1.15rem', color: '#242824', opacity: 0.85, lineHeight: '1.5', marginBottom: '1.75rem', fontWeight: 500 }}>
            Enriched with Natural Curcumin
          </p>

          <p style={{ fontSize: '1rem', color: '#242824', opacity: 0.85, lineHeight: '1.6', marginBottom: '2rem' }}>
            Turmeric extract, ginger, black pepper, cardamom and cinnamon in convenient 2g single-serve sachets.
          </p>

          <div
            style={{
              display: 'flex',
              alignItems: 'baseline',
              gap: '1rem',
              marginBottom: '1.75rem'
            }}
          >
            <span style={{ fontSize: '2rem', fontWeight: '700', color: '#143420' }}>
              ₹{(unitPrice * quantity).toLocaleString('en-IN')}
            </span>
            <span style={{ fontSize: '0.9rem', color: '#242824', opacity: 0.7 }}>
              ₹{unitPrice} per box
            </span>
          </div>

          {/* Standard Quantity Selector */}
          <div style={{ marginBottom: '1.75rem' }}>
            <div style={{ fontSize: '0.8rem', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.05em', color: '#143420', opacity: 0.75, marginBottom: '0.65rem' }}>
              Quantity
            </div>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                border: '1px solid rgba(20, 52, 32, 0.25)',
                borderRadius: '8px',
                backgroundColor: '#FFFFFF'
              }}
            >
              <button
                type="button"
                aria-label="Decrease quantity"
                onClick={() => setQuantity(q => Math.max(1, q - 1))}
                style={{
                  padding: '0.75rem 1rem',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  color: '#143420',
                  display: 'flex',
                  alignItems: 'center'
                }}
              >
                <Minus size={16} />
              </button>
              <span style={{ minWidth: '40px', textAlign: 'center', fontWeight: 600, color: '#143420' }}>
                {quantity}
              </span>
              <button
                type="button"
                aria-label="Increase quantity"
                onClick={() => setQuantity(q => q + 1)}
                style={{
                  padding: '0.75rem 1rem',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  color: '#143420',
                  display: 'flex',
                  alignItems: 'center'
                }}
              >
                <Plus size={16} />
              </button>
            </div>
          </div>

          {/* Add to Cart & Buy Now */}
          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', marginBottom: '1.25rem' }}>
            <button
              type="button"
              onClick={handleAddToCart}
              style={{
                flex: 1,
                minWidth: '160px',
                padding: '1.05rem 1.25rem',
                backgroundColor: '#143420',
                color: '#FFFFFF',
                border: '1px solid #143420',
                borderRadius: '8px',
                fontSize: '0.9rem',
                fontWeight: '700',
                textTransform: 'uppercase',
                letterSpacing: '0.06em',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5rem'
              }}
            >
              <ShoppingBag size={18} />
              <span>Add to Cart</span>
            </button>
            <button
              type="button"
              onClick={handleBuyNow}
              style={{
                flex: 1,
                minWidth: '160px',
                padding: '1.05rem 1.25rem',
                backgroundColor: 'transparent',
                color: '#143420',
                border: '1px solid #143420',
                borderRadius: '8px',
                fontSize: '0.9rem',
                fontWeight: '700',
                textTransform: 'uppercase',
                letterSpacing: '0.06em',
                cursor: 'pointer'
              }}
            >
              Buy Now
            </button>
          </div>

          {addedMessage && (
            <div style={{ background: '#E9EDE5', color: '#143420', padding: '0.85rem 1rem', borderRadius: '8px', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.9rem', fontWeight: '600' }}>
              <Check size={17} /> Added to cart!
            </div>
          )}

          {/* Product Highlights */}
          <div
            className="pdp-trust-badges"
            style={{
              display: 'flex',
              justifyContent: 'flex-start',
              gap: '2rem',
              flexWrap: 'wrap',
              opacity: 0.85,
              fontSize: '0.8rem',
              fontWeight: '600',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              color: '#143420'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Package size={16} color={accentColor} /> 30 Sachets × 2g | 60g
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Leaf size={16} color={accentColor} /> Natural Curcumin Blend
            </div>
          </div>
        </div>
      </section>

      {/* 2. PRODUCT INFORMATION TABS */}
      <section
        id="how-to-use"
        className="container"
        style={{
          paddingTop: '2rem',
          paddingBottom: '3rem',
          borderTop: `1px solid ${borderColor}`,
          borderBottom: `1px solid ${borderColor}`
        }}
      >
        <div className="pdp-tabs-container" style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
          {[
            { id: 'overview', label: 'Overview' },
            { id: 'ingredients', label: 'Ingredients' },
            { id: 'how-to-use', label: 'How to Use' }
          ].map(tab => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              style={{
                background: 'none',
                border: 'none',
                padding: '1rem 0',
                fontSize: '0.9rem',
                fontWeight: '600',
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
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
        <div style={{ paddingTop: '1.75rem', lineHeight: '1.6', maxWidth: '760px' }}>
          {tabContent[activeTab]}
        </div>
      </section>

      {/* 3. FAQ */}
      <section className="container" style={{ paddingTop: '4rem', paddingBottom: '4rem', borderBottom: `1px solid ${borderColor}` }}>
        <h2 style={{ fontFamily: '"Cairo", sans-serif', fontSize: '2rem', fontWeight: '600', color: '#143420', marginBottom: '2.5rem', letterSpacing: '-0.02em' }}>
          Frequently Asked Questions
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {faqItems.map((q, i) => (
            <div
              key={q.q}
              onClick={() => setOpenFaqIndex(openFaqIndex === i ? null : i)}
              style={{
                paddingTop: '1.5rem',
                paddingBottom: '1.5rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.75rem',
                cursor: 'pointer',
                borderTop: `1px solid ${borderColor}`
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
                <span style={{ fontWeight: '600', color: '#143420' }}>{q.q}</span>
                <Plus
                  size={20}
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
                <div style={{ color: '#242824', opacity: 0.85, fontSize: '0.95rem', lineHeight: '1.6' }}>
                  {q.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* 4. EXPLORE MORE PRODUCTS */}
      <section className="container" style={{ paddingTop: '4rem', paddingBottom: '5rem' }}>
        <h2 style={{ fontFamily: '"Cairo", sans-serif', fontSize: '2rem', fontWeight: '600', color: '#143420', marginBottom: '2.5rem', letterSpacing: '-0.02em' }}>
          Explore More Products
        </h2>
        <div className="mobile-stack" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
          {upcomingProducts.map(item => (
            <div
              key={item.id}
              style={{
                padding: '1.5rem',
                display: 'flex',
                gap: '1.5rem',
                alignItems: 'center',
                backgroundColor: '#FFFFFF',
                border: `1px solid ${borderColor}`,
                borderRadius: '16px'
              }}
            >
              <div
                style={{
                  width: '120px',
                  height: '120px',
                  backgroundColor: '#F3EEE4',
                  borderRadius: '12px',
                  overflow: 'hidden',
                  flexShrink: 0,
                  border: `1px solid ${borderColor}`
                }}
              >
                <img
                  src={item.image}
                  alt={item.name}
                  loading="lazy"
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                />
              </div>
              <div>
                <h4 style={{ fontSize: '1.2rem', fontWeight: '600', color: '#143420', margin: '0 0 0.25rem 0' }}>{item.name}</h4>
                <p style={{ opacity: 0.75, fontSize: '0.9rem', color: '#242824', margin: '0 0 0.4rem 0' }}>{item.subtitle}</p>
                <div style={{ fontSize: '1rem', fontWeight: '700', color: '#143420', marginBottom: '0.7rem' }}>₹600</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Link
                    to="/shop"
                    style={{
                      padding: '0.55rem 1.15rem',
                      backgroundColor: '#143420',
                      color: '#FFFFFF',
                      border: '1px solid #143420',
                      borderRadius: '6px',
                      fontSize: '0.72rem',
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
                    onClick={() => addCartItem(products.find(p => p.name === item.name) || { ...item, price: 600 }, 1, 'Original', 'Standard')}
                    style={{
                      padding: '0.5rem',
                      background: 'transparent',
                      border: '1px solid #143420',
                      borderRadius: '6px',
                      color: '#143420',
                      display: 'inline-flex',
                      cursor: 'pointer'
                    }}
                  >
                    <ShoppingBag size={15} />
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
