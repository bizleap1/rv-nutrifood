import React, { useState, useContext } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Check } from 'lucide-react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import { AppContext } from '../context/AppContext';
import { motion } from 'framer-motion';

const ShopAll = () => {
  const { products, addCartItem } = useContext(AppContext);
  const [addedItems, setAddedItems] = useState({});
  const [sectionRef] = useIntersectionObserver({ threshold: 0.1 });

  const goldenElixir = products[0] || {
    id: 1,
    name: "Golden Elixir",
    subtitle: "Enriched with Natural Curcumin",
    servings: "30 Sachets × 2g | 60g",
    image: "/products/golden-elixir-sachets.webp",
    hoverImage: "/products/golden-elixir-box.webp",
    flavors: ["Original Spice Blend"]
  };

  const shopItems = [
    {
      ...goldenElixir,
      id: "golden-elixir",
      productId: goldenElixir.id,
      image: "/products/golden-elixir-sachets.webp",
      hoverImage: "/products/golden-elixir-box.webp",
      packSize: goldenElixir.packSize || goldenElixir.servings || "30 Sachets × 2g | 60g",
      ctaLabel: "Shop Now"
    },
    {
      ...(products.find(p => p.id === 4) || {
        id: 4,
        name: "Curcumin Gummies",
        subtitle: "RV Nutrifoods",
        price: null,
        packSize: "",
        image: "/products/curcumin-gummies.jpg",
        hoverImage: "/products/curcumin-gummies.jpg",
        flavors: []
      }),
      id: "coming-soon-curcumin-gummies",
      productId: 4,
      ctaLabel: "Shop Now"
    },
    {
      ...(products.find(p => p.id === 5) || {
        id: 5,
        name: "Seabuckthorn Biotin Gummies",
        subtitle: "RV Nutrifoods",
        price: null,
        packSize: "",
        image: "/products/seabuckthorn-biotin-gummies.jpg",
        hoverImage: "/products/seabuckthorn-biotin-gummies.jpg",
        flavors: []
      }),
      id: "coming-soon-seabuckthorn-biotin-gummies",
      productId: 5,
      ctaLabel: "Shop Now"
    },
    {
      ...(products.find(p => p.id === 6) || {
        id: 6,
        name: "Acidity Relief Gummies",
        subtitle: "RV Nutrifoods",
        price: null,
        packSize: "",
        image: "/products/acidity-relief-gummies.jpg",
        hoverImage: "/products/acidity-relief-gummies.jpg",
        flavors: []
      }),
      id: "coming-soon-acidity-relief-gummies",
      productId: 6,
      ctaLabel: "Shop Now"
    },
    {
      ...(products.find(p => p.id === 7) || {
        id: 7,
        name: "Acidity Relief Powder",
        subtitle: "RV Nutrifoods",
        price: null,
        packSize: "",
        image: "/products/acidity-relief-powder.jpg",
        hoverImage: "/products/acidity-relief-powder.jpg",
        flavors: []
      }),
      id: "coming-soon-acidity-relief-powder",
      productId: 7,
      ctaLabel: "Shop Now"
    }
  ];

  const handleAddToCart = (e, product) => {
    e.preventDefault();
    e.stopPropagation();
    addCartItem(product, 1, product.flavors?.[0] || "Original Spice Blend", product.servings);
    setAddedItems(prev => ({ ...prev, [product.id]: true }));
    setTimeout(() => {
      setAddedItems(prev => ({ ...prev, [product.id]: false }));
    }, 2000);
  };

  return (
    <main className="shop-page" style={{ background: 'var(--bg-primary)', minHeight: '100vh', paddingTop: 'calc(var(--header-height) + 2rem)' }}>
      <div
        className="page-hero shop-hero-default"
        style={{
          height: 'auto',
          minHeight: 'auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          paddingTop: '1rem',
          paddingBottom: '1rem',
          background: '#FFF0DB'
        }}
      >
        <div
          className="page-hero-text"
          style={{
            backgroundColor: 'transparent',
            color: '#143420',
            width: '100%',
            padding: '1.5rem 0 0.5rem'
          }}
        >
          <div className="container" style={{ textAlign: 'left' }}>
            <span className="hero-eyebrow" style={{ color: '#B99A55', letterSpacing: '0.12em', fontSize: '13px', fontWeight: 600, textTransform: 'uppercase', display: 'block' }}>
              RV NUTRIFOODS
            </span>
            <h1 style={{ fontFamily: '"Cairo", sans-serif', fontWeight: 600, fontSize: 'clamp(2.25rem, 4.5vw, 3.25rem)', color: '#143420', margin: '0.6rem 0 1rem 0', lineHeight: 1.1, letterSpacing: '-0.02em', textAlign: 'left' }}>
              Explore Our Products
            </h1>
            <div style={{ width: '48px', height: '2px', backgroundColor: '#B99A55', margin: '0 0 1rem 0', borderRadius: '2px' }} />
            <p style={{ color: '#242824', margin: 0, textAlign: 'left', maxWidth: '520px', lineHeight: '1.6', opacity: 0.85, fontSize: '1.05rem' }}>
              Rooted in nature. Crafted for everyday wellness.
            </p>
          </div>
        </div>
      </div>

      <section className="product-section" id="shop-grid" ref={sectionRef} style={{ padding: '2rem 0 5rem 0' }}>
        <div className="container">
          <motion.div
            className="shop-three-col-grid"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            {shopItems.map((product, index) => {
              const hasPrice = typeof product.price === 'number' && Number.isFinite(product.price) && product.price > 0;
              const targetProductId = product.productId ?? product.id;
              const canPurchase = hasPrice;
              const CardWrapper = canPurchase ? Link : 'div';
              const wrapperProps = canPurchase ? { to: `/product/${targetProductId}` } : {};

              return (
                <motion.div
                  key={product.id}
                  id={String(product.id)}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  style={{ height: '100%', minWidth: 0 }}
                >
                  <CardWrapper
                    {...wrapperProps}
                    className="product-card"
                    style={{
                      textDecoration: 'none',
                      display: 'flex',
                      flexDirection: 'column',
                      height: '100%',
                      transition: 'transform 0.3s ease',
                      gap: '1rem',
                      cursor: canPurchase ? 'pointer' : 'default'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'translateY(-6px)';
                      const imgWrapper = e.currentTarget.querySelector('.product-image-wrapper');
                      if (imgWrapper) imgWrapper.style.boxShadow = '0 15px 35px rgba(20, 52, 32, 0.1)';
                      const mainImg = e.currentTarget.querySelector('.product-image-main');
                      const hoverImg = e.currentTarget.querySelector('.product-image-hover');
                      if (!product.isComingSoon && mainImg && hoverImg) {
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
                      if (!product.isComingSoon && mainImg && hoverImg) {
                        mainImg.style.opacity = '1';
                        hoverImg.style.opacity = '0';
                      }
                    }}
                  >
                    <div
                      className="product-image-wrapper"
                      style={{
                        backgroundColor: product.isPortraitPack ? '#F3EEE4' : '#FFF8EE',
                        borderRadius: '12px',
                        border: '1px solid rgba(20, 52, 32, 0.1)',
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
                    </div>

                    <div className="product-info" style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', flexGrow: 1 }}>
                      <div>
                        <h3
                          className="product-name"
                          style={{
                            fontSize: 'clamp(1rem, 2vw, 1.35rem)',
                            fontWeight: '700',
                            color: '#143420',
                            margin: '0 0 0.5rem 0',
                            letterSpacing: '-0.02em',
                            textTransform: 'uppercase'
                          }}
                        >
                          {product.name}
                        </h3>
                        {product.packSize && (
                          <span
                            className="badge"
                            style={{
                              backgroundColor: '#B99A55',
                              color: '#FFFFFF',
                              fontSize: '0.68rem',
                              padding: '0.3rem 0.65rem',
                              borderRadius: '4px',
                              fontWeight: '700',
                              textTransform: 'uppercase',
                              letterSpacing: '0.05em',
                              display: 'inline-block'
                            }}
                          >
                            {product.packSize}
                          </span>
                        )}
                      </div>

                      <p
                        className="product-subtitle"
                        style={{
                          fontSize: '0.88rem',
                          opacity: 0.85,
                          margin: 0,
                          color: '#242824',
                          lineHeight: '1.4',
                          fontWeight: '600'
                        }}
                      >
                        {product.subtitle}
                      </p>

                      {hasPrice && (
                        <div style={{ fontSize: '1.1rem', fontWeight: '700', color: '#143420' }}>
                          ₹{product.price}
                        </div>
                      )}

                      <div style={{ marginTop: 'auto', paddingTop: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <button
                          type="button"
                          disabled={!hasPrice}
                          aria-disabled={!hasPrice}
                          title={!hasPrice ? 'Set a price in AppContext.jsx to enable purchasing' : undefined}
                          className="shop-now-btn"
                          style={{
                            padding: '0.7rem 1.4rem',
                            backgroundColor: '#143420',
                            color: '#FFFFFF',
                            border: '1px solid #143420',
                            borderRadius: '6px',
                            fontSize: '0.75rem',
                            fontWeight: '700',
                            textTransform: 'uppercase',
                            letterSpacing: '0.05em',
                            textAlign: 'center',
                            whiteSpace: 'nowrap',
                            opacity: hasPrice ? 1 : 0.45,
                            cursor: hasPrice ? 'pointer' : 'not-allowed'
                          }}
                        >
                          {product.ctaLabel}
                        </button>
                        <button
                          type="button"
                          aria-label="Add to Cart"
                          disabled={!hasPrice}
                          aria-disabled={!hasPrice}
                          title={!hasPrice ? 'Set a price in AppContext.jsx to enable purchasing' : undefined}
                          onClick={(e) => {
                            if (!hasPrice) {
                              e.preventDefault();
                              e.stopPropagation();
                              return;
                            }
                            handleAddToCart(e, { ...product, id: targetProductId });
                          }}
                          style={{
                            padding: '0.62rem',
                            background: 'transparent',
                            border: '1px solid #143420',
                            borderRadius: '6px',
                            cursor: hasPrice ? 'pointer' : 'not-allowed',
                            opacity: hasPrice ? 1 : 0.45,
                            color: '#143420',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                          }}
                        >
                          {addedItems[targetProductId] ? <Check size={16} /> : <ShoppingBag size={16} />}
                        </button>
                      </div>
                    </div>
                  </CardWrapper>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>
    </main>
  );
};

export default ShopAll;
