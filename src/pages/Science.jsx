import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLenis } from 'lenis/react';

gsap.registerPlugin(ScrollTrigger);

const ingredientsList = [
  {
    id: 1,
    step: '01',
    name: 'Turmeric Extract',
    description: 'The foundation, sourced from Meghalaya.',
    image: '/ingredients/turmeric.webp',
    alt: 'Turmeric Extract with 95% curcumin'
  },
  {
    id: 2,
    step: '02',
    name: 'Ginger',
    description: 'Adds natural warmth.',
    image: '/ingredients/ginger.webp',
    alt: 'Fresh Ginger botanical ingredient'
  },
  {
    id: 3,
    step: '03',
    name: 'Black Pepper',
    description: 'A classic spice in the blend.',
    image: '/ingredients/black-pepper.webp',
    alt: 'Whole Black Peppercorns'
  },
  {
    id: 4,
    step: '04',
    name: 'Cardamom & Cinnamon',
    description: 'A warm, aromatic flavour.',
    image: '/ingredients/natural-spices.webp',
    alt: 'Cardamom pods and Cinnamon sticks'
  }
];

const howToUseSteps = [
  {
    step: '01',
    title: 'Tear',
    description: '1 sachet (2 g)',
    image: '/products/golden-elixir-sachets.webp',
    alt: 'Golden Elixir 2 g sachets'
  },
  {
    step: '02',
    title: 'Pour',
    description: '150 ml hot milk or water',
    image: '/products/enjoy-pour.jpg',
    alt: 'Pouring Golden Elixir into 150 ml hot milk'
  },
  {
    step: '03',
    title: 'Stir',
    description: 'Gently. No sugar or sweetener',
    image: '/products/enjoy-stir.jpg',
    alt: 'Stirring Golden Elixir gently with a spoon'
  },
  {
    step: '04',
    title: 'Sip',
    description: 'Enjoy it warm',
    image: '/products/enjoy-sip.jpg',
    alt: 'Warm cup of Golden Elixir ready to sip'
  }
];

const Science = () => {
  const archGridRef = useRef(null);
  const archInView = useInView(archGridRef, { once: true, amount: 0.15 });
  const prefersReducedMotion = useReducedMotion();
  const shouldRevealArch = Boolean(prefersReducedMotion || archInView);

  const guidelinesRef = useRef(null);
  const liquidGroupRef = useRef(null);
  const liquidTextClipRectRef = useRef(null);

  useLenis(() => {
    ScrollTrigger.update();
  });

  useEffect(() => {
    const band = guidelinesRef.current;
    const liquidGroup = liquidGroupRef.current;
    const textClipRect = liquidTextClipRectRef.current;
    if (!band || !liquidGroup || !textClipRect) return;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      // Liquid starts filled to the 150 ml line (y = 0) and drains slowly down as you scroll
      gsap.set(liquidGroup, { y: 0 });
      gsap.set(textClipRect, { y: 0 });

      gsap.to([liquidGroup, textClipRect], {
        y: 162,
        ease: 'none',
        scrollTrigger: {
          trigger: band,
          start: 'top 70%',
          end: 'bottom 25%',
          scrub: 0.45,
          invalidateOnRefresh: true
        }
      });
    });

    const timer = window.setTimeout(() => ScrollTrigger.refresh(), 100);
    return () => {
      window.clearTimeout(timer);
      mm.revert();
    };
  }, []);

  return (
    <main className="science-page-container" style={{ backgroundColor: '#FFF0DB', color: '#242824', minHeight: '100vh' }}>
      {/* Header */}
      <section
        className="science-hero-section"
        style={{
          paddingTop: 'calc(var(--header-height) + 2.75rem)',
          paddingBottom: '2.25rem',
          backgroundColor: '#FFF0DB',
          textAlign: 'left'
        }}
      >
        <div className="container">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            style={{
              display: 'block',
              fontWeight: 500,
              fontSize: '13px',
              color: '#9C7E3B',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              marginBottom: '0.75rem'
            }}
          >
            GOLDEN ELIXIR BOTANICALS
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.05 }}
            style={{
              fontWeight: 500,
              fontSize: 'clamp(2rem, 4.5vw, 3.25rem)',
              color: '#143420',
              lineHeight: 1.12,
              margin: '0 0 0.85rem 0',
              letterSpacing: '-0.025em'
            }}
          >
            Nature behind every sachet.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            style={{
              fontSize: '1.05rem',
              color: '#242824',
              opacity: 0.88,
              lineHeight: 1.6,
              margin: 0
            }}
          >
            A thoughtful blend of botanical ingredients.
          </motion.p>
        </div>
      </section>

      {/* Staggered Arch Ingredients Grid */}
      <section className="science-arch-section" style={{ padding: '0.75rem 0 4rem 0', backgroundColor: '#FFF0DB' }}>
        <div className="container">
          <div ref={archGridRef} className="ingredient-arch-grid">
            {ingredientsList.map((item, idx) => {
              const staggerDelay = idx * 0.25;
              return (
                <article
                  key={item.id}
                  className={`ingredient-arch-card ${idx % 2 === 1 ? 'is-staggered' : ''}`}
                >
                  <div className="ingredient-arch-frame">
                    <motion.div
                      className="ingredient-arch-curtain"
                      initial={
                        prefersReducedMotion
                          ? { clipPath: 'inset(0% 0% 0% 0%)' }
                          : { clipPath: 'inset(100% 0% 0% 0%)' }
                      }
                      animate={{
                        clipPath: shouldRevealArch
                          ? 'inset(0% 0% 0% 0%)'
                          : 'inset(100% 0% 0% 0%)'
                      }}
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : {
                              duration: 0.85,
                              delay: staggerDelay,
                              ease: [0.22, 1, 0.36, 1]
                            }
                      }
                    >
                      <motion.img
                        src={item.image}
                        alt={item.alt}
                        className="ingredient-arch-img"
                        initial={prefersReducedMotion ? { scale: 1 } : { scale: 1.16 }}
                        animate={{ scale: shouldRevealArch ? 1 : 1.16 }}
                        transition={
                          prefersReducedMotion
                            ? { duration: 0 }
                            : {
                                duration: 1.35,
                                delay: staggerDelay,
                                ease: [0.22, 1, 0.36, 1]
                              }
                        }
                      />
                    </motion.div>
                  </div>
                  <motion.h2
                    className="ingredient-arch-name"
                    initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
                    animate={{ opacity: shouldRevealArch ? 1 : 0 }}
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : {
                            duration: 0.55,
                            delay: staggerDelay + 0.65,
                            ease: 'easeOut'
                          }
                    }
                  >
                    {item.name}
                  </motion.h2>
                  <motion.p
                    className="ingredient-arch-desc"
                    initial={prefersReducedMotion ? { opacity: 0.85 } : { opacity: 0 }}
                    animate={{ opacity: shouldRevealArch ? 0.85 : 0 }}
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : {
                            duration: 0.5,
                            delay: staggerDelay + 0.72,
                            ease: 'easeOut'
                          }
                    }
                  >
                    {item.description}
                  </motion.p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Wavy Circular "How to Enjoy" Timeline */}
      <section className="wave-ritual-section">
        <div className="container">
          <div className="ritual-gallery-header">
            <span className="ritual-gallery-eyebrow">THE DAILY RITUAL</span>
            <h2 className="ritual-gallery-title">How to Enjoy</h2>
            <p className="ritual-gallery-sub">Four simple steps to a warm cup of Golden Elixir.</p>
          </div>
        </div>

        <div className="wave-ritual-stage">
          <svg
            className="wave-ritual-ribbon"
            viewBox="0 0 1440 280"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M -20 112 C 110 112, 160 112, 235 162 C 325 222, 415 222, 505 162 C 595 102, 685 88, 775 130 C 865 172, 930 220, 1020 220 C 1110 220, 1185 165, 1265 165 C 1345 165, 1385 105, 1465 105"
              fill="none"
              stroke="#F4CE7C"
              strokeWidth="22"
              strokeLinecap="round"
            />
          </svg>

          <div className="container wave-ritual-grid">
            {howToUseSteps.map((item, idx) => (
              <motion.article
                key={item.step}
                initial={{ opacity: 1, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className={`wave-ritual-step ${idx % 2 === 1 ? 'is-low' : 'is-high'}`}
              >
                <div className="wave-ritual-circle is-photo">
                  <img src={item.image} alt={item.alt} loading="lazy" />
                </div>
                <span className="wave-ritual-num">{item.step}</span>
                <h3 className="wave-ritual-title">{item.title}</h3>
                <p className="wave-ritual-desc">{item.description}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Full-Bleed Deep Forest Green "Consumption Guidelines" Band with Scroll-Draining Glass */}
      <section ref={guidelinesRef} className="consumption-guidelines-band">
        <div className="container cg-layout">
          <h2 className="cg-top-title">Consumption Guidelines</h2>

          <div className="cg-grid">
            {/* Left: Clean Minimal Tapered Glass with Dashed Line */}
            <div className="cg-glass-col">
              <svg
                className="cg-glass-svg"
                viewBox="0 0 220 310"
                fill="none"
                role="img"
                aria-label="Glass filled with 150 ml golden elixir"
              >
                <defs>
                  {/* Tapered inner glass mask */}
                  <clipPath id="cg-glass-inner-clip">
                    <path d="M 35 28 L 185 28 L 160 284 Q 159 294 149 294 L 71 294 Q 61 294 60 284 Z" />
                  </clipPath>
                  {/* Moving liquid level mask for dual-tone legible "150 ml" label */}
                  <clipPath id="cg-liquid-level-clip">
                    <rect ref={liquidTextClipRectRef} x="0" y="96" width="220" height="220" />
                  </clipPath>
                </defs>

                {/* Golden yellow liquid (drains downward on scroll) */}
                <g clipPath="url(#cg-glass-inner-clip)">
                  <g ref={liquidGroupRef} className="cg-liquid-group">
                    <rect x="20" y="96" width="180" height="215" fill="#F5C763" />
                    <line
                      x1="28"
                      y1="96"
                      x2="192"
                      y2="96"
                      stroke="#FFF4DC"
                      strokeWidth="3.5"
                      strokeDasharray="6 6"
                      strokeLinecap="round"
                    />
                  </g>
                </g>

                {/* Cream "150 ml" label visible above the draining liquid */}
                <text
                  x="110"
                  y="196"
                  textAnchor="middle"
                  className="cg-glass-label cg-glass-label-light"
                >
                  150 ml
                </text>

                {/* Dark green "150 ml" label clipped cleanly inside the golden liquid */}
                <text
                  x="110"
                  y="196"
                  textAnchor="middle"
                  clipPath="url(#cg-liquid-level-clip)"
                  className="cg-glass-label cg-glass-label-dark"
                >
                  150 ml
                </text>

                {/* Glass outer rim & walls */}
                <path
                  d="M 27 24 L 193 24 L 166 286 Q 164 300 150 300 L 70 300 Q 56 300 54 286 Z"
                  stroke="#EFE5CE"
                  strokeWidth="4"
                  strokeLinejoin="round"
                  fill="none"
                />
              </svg>
            </div>

            {/* Right: 3 Clean Hairline-Divided Guideline Rows */}
            <div className="cg-list">
              <div className="cg-row">
                <div className="cg-metric">2 g</div>
                <div className="cg-copy">
                  <h3>Daily serving</h3>
                  <p>1 sachet with 150 ml of hot water or hot milk.</p>
                </div>
              </div>

              <div className="cg-row">
                <div className="cg-metric">5+</div>
                <div className="cg-copy">
                  <h3>Age</h3>
                  <p>For individuals above 5 years, with age-appropriate dosage.</p>
                </div>
              </div>

              <div className="cg-row">
                <div className="cg-metric">Ask</div>
                <div className="cg-copy">
                  <h3>Pregnancy</h3>
                  <p>Pregnant women must consult their doctor before consumption.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Compact Split Golden Elixir CTA */}
      <section style={{ padding: '4rem 0 4.5rem 0', backgroundColor: '#FFF0DB' }}>
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="mobile-stack"
            style={{
              width: '100%',
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 'clamp(1.75rem, 4vw, 3.5rem)',
              alignItems: 'center'
            }}
          >
            <div
              style={{
                borderRadius: '14px',
                overflow: 'hidden',
                aspectRatio: '5 / 4',
                backgroundColor: '#FFF8EE'
              }}
            >
              <img
                src="/products/golden-elixir-box.webp"
                alt="Golden Elixir Box"
                loading="lazy"
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '0.85rem' }}>
              <span style={{ fontSize: '13px', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#9C7E3B' }}>
                30 SACHETS × 2G | 60G
              </span>
              <h2
                style={{
                  fontSize: 'clamp(1.75rem, 3.2vw, 2.35rem)',
                  fontWeight: 500,
                  color: '#143420',
                  margin: 0,
                  letterSpacing: '-0.02em',
                  lineHeight: 1.15
                }}
              >
                Golden Elixir
              </h2>
              <p
                style={{
                  fontSize: '1rem',
                  color: '#242824',
                  margin: '0 0 0.5rem 0',
                  lineHeight: 1.6,
                  opacity: 0.92
                }}
              >
                Enriched with Natural Curcumin. Crafted for your everyday golden ritual.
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
                  padding: '0.8rem 1.75rem',
                  textDecoration: 'none'
                }}
              >
                Shop Now
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
};

export default Science;
