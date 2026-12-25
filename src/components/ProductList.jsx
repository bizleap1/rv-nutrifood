import React, { useContext, useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Check } from 'lucide-react';
import { AppContext } from '../context/AppContext';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import { motion } from 'framer-motion';

const ProductList = ({ hideHeader = false, title = "Explore Our Products", subtitle = "", centeredHeader = false }) => {
  const { products, addCartItem } = useContext(AppContext);
  const [addedItems, setAddedItems] = useState({});
  const [sectionRef] = useIntersectionObserver({ threshold: 0.1 });
  const carouselRef = useRef(null);

  const goldenElixir = products[0] || {
    id: 1,
    name: "Golden Elixir",
    subtitle: "Enriched with Natural Curcumin",
    servings: "30 Sachets × 2g | 60g",
    image: "/products/golden-elixir-box.webp",
    hoverImage: "/products/golden-elixir-sachets.webp",
    flavors: ["Original Spice Blend"]
  };

  const showcaseItems = [
    {
      ...goldenElixir,
      badge: "30 Sachets × 2g | 60g",
      ctaLabel: "Shop Now",
      isComingSoon: false
    },
    {
      id: "placeholder-capsules",
      name: "Wellness Capsules",
      subtitle: "RV Nutrifoods",
      image: "/products/wellness-capsules.jpg",
      hoverImage: "/products/wellness-capsules-hover.jpg",
      badge: "Coming Soon",
      ctaLabel: "Coming Soon",
      isComingSoon: true
    },
    {
      id: "placeholder-powder",
      name: "Nutrition Powder",
      subtitle: "RV Nutrifoods",
      image: "/products/nutrition-powder.jpg",
      hoverImage: "/products/nutrition-powder-hover.jpg",
      badge: "Coming Soon",
      ctaLabel: "Coming Soon",
      isComingSoon: true
    }
  ];

  // Auto scroll logic for mobile carousel
  useEffect(() => {
    let scrollInterval;
    const isMobile = window.innerWidth <= 768;

    if (isMobile && carouselRef.current) {
      scrollInterval = setInterval(() => {
        const container = carouselRef.current;
        if (!container) return;

        if (container.scrollLeft + container.clientWidth >= container.scrollWidth - 10) {
          container.scrollTo({ left: 0, behavior: 'smooth' });
        } else {
          container.scrollBy({ left: container.clientWidth * 0.85, behavior: 'smooth' });
        }
      }, 3000);
    }

    return () => {
      if (scrollInterval) clearInterval(scrollInterval);
    };
  }, []);

  return (
    <section
      id="shop"
      className="product-section"
      ref={sectionRef}
      style={{ padding: 'clamp(3rem, 5vw, 5rem) 0 clamp(2rem, 3vw, 2.5rem) 0', background: 'var(--bg-primary)' }}
    >
      <div className="container">
        {!hideHeader && (
          <div
            className="section-header"
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '1.5rem',
              justifyContent: centeredHeader ? 'center' : 'space-between',
              alignItems: centeredHeader ? 'center' : 'flex-end',
              marginBottom: '4rem',
              textAlign: centeredHeader ? 'center' : 'left'
            }}
          >
            <div>
              <h2 style={{ fontSize: 'clamp(1.75rem, 5vw, 2.5rem)', fontWeight: '500', margin: '0', letterSpacing: '-0.02em', color: '#143420' }}>
                {title}
              </h2>
              {subtitle && <p style={{ opacity: 0.7, marginTop: '0.75rem', fontSize: '1.1rem', color: '#242824' }}>{subtitle}</p>}
            </div>
          </div>
        )}

        <motion.div
          ref={carouselRef}
          className="product-grid mobile-carousel"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-50px" }}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
            gap: '2rem',
            width: '100%',
            paddingBottom: 0
          }}
        >
          {showcaseItems.map((product, index) => {
            const delayClass = `delay-${(index % 3 + 1) * 100}`;
            const CardWrapper = product.isComingSoon ? 'div' : Link;
            const wrapperProps = product.isComingSoon ? {} : { to: `/product/${product.id}` };

            return (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                style={{ height: '100%', minWidth: 0 }}
              >
                <CardWrapper
                  {...wrapperProps}
                  className={`product-card ${delayClass}`}
                  style={{
                    textDecoration: 'none',
                    display: 'flex',
                    flexDirection: 'column',
                    height: '100%',
                    transition: 'transform 0.3s ease',
                    gap: '1.25rem',
                    cursor: product.isComingSoon ? 'default' : 'pointer'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-6px)';
                    const imgWrapper = e.currentTarget.querySelector('.product-image-wrapper');
                    if (imgWrapper) imgWrapper.style.boxShadow = '0 15px 35px rgba(20, 52, 32, 0.1)';
                    const mainImg = e.currentTarget.querySelector('.product-image-main');
                    const hoverImg = e.currentTarget.querySelector('.product-image-hover');
                    if (mainImg && hoverImg && product.image !== product.hoverImage) {
                      mainImg.style.opacity = '0';
                      hoverImg.style.opacity = '1';
                    }
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    const imgWrapper = e.currentTarget.querySelector('.product-image-wrapper');
                    if (imgWrapper) imgWrapper.style.boxShadow = '0 10px 30px rgba(20, 52, 32, 0.05)';
                    const mainImg = e.currentTarget.querySelector('.product-image-main');
                    const hoverImg = e.currentTarget.querySelector('.product-image-hover');
                    if (mainImg && hoverImg && product.image !== product.hoverImage) {
                      mainImg.style.opacity = '1';
                      hoverImg.style.opacity = '0';
                    }
                  }}
                >
                  <div
                    className="product-image-wrapper"
                    style={{
                      backgroundColor: '#FAF9F5',
                      borderRadius: '12px',
                      border: '1px solid #E9EDE5',
                      display: 'flex',
                      justifyContent: 'center',
                      alignItems: 'center',
                      aspectRatio: '5/4',
                      position: 'relative',
                      overflow: 'hidden',
                      boxShadow: '0 10px 30px rgba(20, 52, 32, 0.05)',
                      transition: 'box-shadow 0.3s ease'
                    }}
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="product-image-main"
                      loading="lazy"
                      style={{
                        position: 'absolute',
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        transition: 'opacity 0.4s ease',
                        opacity: 1,
                        zIndex: 2
                      }}
                    />
                    {product.image !== product.hoverImage && (
                      <img
                        src={product.hoverImage}
                        alt={`${product.name} alternate view`}
                        className="product-image-hover"
                        loading="lazy"
                        style={{
                          position: 'absolute',
                          top: 0,
                          left: 0,
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover',
                          transition: 'opacity 0.4s ease',
                          opacity: 0,
                          zIndex: 1
                        }}
                      />
                    )}
                  </div>

                  <div className="product-info" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', flexGrow: 1 }}>
                    <div>
                      <h3
                        className="product-name"
                        style={{
                          fontSize: '1.35rem',
                          fontWeight: '700',
                          color: '#143420',
                          margin: '0 0 0.65rem 0',
                          letterSpacing: '-0.02em',
                          textTransform: 'uppercase'
                        }}
                      >
                        {product.name}
                      </h3>
                      <span
                        className="badge"
                        style={{
                          backgroundColor: product.isComingSoon ? '#E9EDE5' : '#B99A55',
                          color: product.isComingSoon ? '#143420' : '#FFFFFF',
                          fontSize: '0.7rem',
                          padding: '0.35rem 0.75rem',
                          borderRadius: '4px',
                          fontWeight: '700',
                          textTransform: 'uppercase',
                          letterSpacing: '0.05em',
                          display: 'inline-block'
                        }}
                      >
                        {product.badge}
                      </span>
                    </div>

                    <p
                      className="product-subtitle"
                      style={{
                        fontSize: '0.9rem',
                        opacity: 0.85,
                        margin: 0,
                        color: '#242824',
                        lineHeight: '1.4',
                        fontWeight: '600'
                      }}
                    >
                      {product.subtitle}
                    </p>

                    {!product.isComingSoon && (
                      <div style={{ fontSize: '1.1rem', fontWeight: '700', color: '#143420' }}>
                        ₹{product.price || 600}
                      </div>
                    )}

                    <div
                      style={{
                        marginTop: 'auto',
                        paddingTop: '0.5rem',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem'
                      }}
                    >
                      {product.isComingSoon ? (
                        <button
                          type="button"
                          disabled
                          style={{
                            width: '100%',
                            padding: '0.7rem 1rem',
                            backgroundColor: '#E9EDE5',
                            color: '#143420',
                            border: '1px solid rgba(20, 52, 32, 0.15)',
                            borderRadius: '6px',
                            fontSize: '0.8rem',
                            fontWeight: '700',
                            textTransform: 'uppercase',
                            letterSpacing: '0.06em',
                            cursor: 'not-allowed',
                            opacity: 0.8
                          }}
                        >
                          {product.ctaLabel}
                        </button>
                      ) : (
                        <>
                          <span
                            style={{
                              flex: 1,
                              padding: '0.7rem 1rem',
                              backgroundColor: '#143420',
                              color: '#FFFFFF',
                              border: '1px solid #143420',
                              borderRadius: '6px',
                              fontSize: '0.8rem',
                              fontWeight: '700',
                              textTransform: 'uppercase',
                              letterSpacing: '0.06em',
                              textAlign: 'center'
                            }}
                          >
                            {product.ctaLabel}
                          </span>
                          <button
                            type="button"
                            aria-label="Add to Cart"
                            onClick={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                              addCartItem(goldenElixir, 1, goldenElixir.flavors?.[0] || "Original Spice Blend", goldenElixir.servings);
                              setAddedItems(prev => ({ ...prev, [product.id]: true }));
                              setTimeout(() => {
                                setAddedItems(prev => ({ ...prev, [product.id]: false }));
                              }, 2000);
                            }}
                            style={{
                              padding: '0.65rem',
                              background: 'transparent',
                              border: '1px solid #143420',
                              borderRadius: '6px',
                              cursor: 'pointer',
                              color: '#143420',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center'
                            }}
                          >
                            {addedItems[product.id] ? <Check size={18} /> : <ShoppingBag size={18} />}
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                </CardWrapper>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default ProductList;
