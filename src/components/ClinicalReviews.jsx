import React, { useRef, useContext, useState } from 'react';
import { Star, ArrowLeft, ArrowRight } from 'lucide-react';
import { AppContext } from '../context/AppContext';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { motion } from 'framer-motion';

gsap.registerPlugin(ScrollTrigger);

const ClinicalReviews = () => {
  const { products } = useContext(AppContext);
  const sectionRef = useRef(null);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [prevIndex, setPrevIndex] = useState(0);
  const isAnimating = useRef(false);
  const timerRef = useRef(null);

  const reviews = [
    {
      id: 1,
      quote: "Prototype placeholder: Golden Elixir pairs turmeric extract with ginger, black pepper, cardamom and cinnamon in 2g sachets.",
      author: "Blend Overview",
      title: "Placeholder Highlight 01",
      productId: 1
    },
    {
      id: 2,
      quote: "Prototype placeholder: 30 pre-measured sachets per box for a simple, consistent daily wellness ritual.",
      author: "Packaging Format",
      title: "Placeholder Highlight 02",
      productId: 2
    },
    {
      id: 3,
      quote: "Prototype placeholder: Stir one 2g sachet into warm water or milk — no scooping or measuring required.",
      author: "Daily Preparation",
      title: "Placeholder Highlight 03",
      productId: 3
    },
    {
      id: 4,
      quote: "Prototype placeholder: Verified customer feedback and reviews will be added here once available.",
      author: "Customer Feedback",
      title: "Placeholder Section",
      productId: 4
    }
  ];

  const handleNext = () => {
    if (isAnimating.current) return;
    setPrevIndex(currentIndex);
    setCurrentIndex((prev) => (prev + 1) % reviews.length);
    resetTimer();
  };

  const handlePrev = () => {
    if (isAnimating.current) return;
    setPrevIndex(currentIndex);
    setCurrentIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
    resetTimer();
  };

  const resetTimer = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      if (!isAnimating.current) {
        setPrevIndex(currentIndex);
        setCurrentIndex((prev) => (prev + 1) % reviews.length);
      }
    }, 4500);
  };

  React.useEffect(() => {
    timerRef.current = setInterval(() => {
      if (!isAnimating.current) {
        setPrevIndex(currentIndex);
        setCurrentIndex((prev) => (prev + 1) % reviews.length);
      }
    }, 4500);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [currentIndex]);

  useGSAP(() => {
    const items = reviews.map((_, i) => ({
      textWrap: document.querySelectorAll('.review-text-anim')[i],
      imgWrap: document.querySelectorAll('.review-img-anim')[i],
      img: document.querySelectorAll('.cr-main-img')[i],
      info: document.querySelectorAll('.review-info-anim')[i],
    }));

    if (currentIndex === prevIndex) {
      for (let i = 0; i < items.length; i++) {
        if (i === currentIndex) {
          gsap.set(items[i].textWrap, { y: 0, autoAlpha: 1 });
          gsap.set(items[i].info, { y: 0, autoAlpha: 1 });
          gsap.set(items[i].imgWrap, { autoAlpha: 1 });
          gsap.set(items[i].img, { scale: 1 });
        } else {
          gsap.set(items[i].textWrap, { y: 50, autoAlpha: 0 });
          gsap.set(items[i].info, { y: 0, autoAlpha: 0 });
          gsap.set(items[i].imgWrap, { autoAlpha: 0 });
          gsap.set(items[i].img, { scale: 1.05 });
        }
      }
      return;
    }

    isAnimating.current = true;
    
    const transitionDur = 0.8;
    const tl = gsap.timeline({
      onComplete: () => { isAnimating.current = false; }
    });

    tl.to(items[prevIndex].imgWrap, { autoAlpha: 0, duration: transitionDur, ease: 'power2.inOut' }, 0)
      .to(items[prevIndex].info, { autoAlpha: 0, duration: transitionDur, ease: 'power2.inOut' }, 0)
      .to(items[currentIndex].imgWrap, { autoAlpha: 1, duration: transitionDur, ease: 'power2.inOut' }, 0)
      .fromTo(items[currentIndex].info, { autoAlpha: 0 }, { autoAlpha: 1, duration: transitionDur, ease: 'power2.inOut' }, 0)
      .fromTo(items[currentIndex].img, { scale: 1.05 }, { scale: 1, duration: transitionDur, ease: 'power2.out' }, 0)
      .to(items[prevIndex].textWrap, { y: -20, autoAlpha: 0, duration: 0.4, ease: 'power2.in' }, 0)
      .fromTo(items[currentIndex].textWrap, { y: 20, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.5, ease: 'power2.out' }, 0.4);

  }, { dependencies: [currentIndex], scope: sectionRef });

  return (
    <section ref={sectionRef} className="clinical-reviews-section">
      <div className="container h-full flex flex-col justify-center">

        {/* Header */}
        <motion.div 
          className="reviews-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="reviews-title">Golden Elixir Highlights</h2>
          <div className="reviews-stars-summary">
            <div className="stars-flex">
              {[...Array(5)].map((_, i) => <Star key={i} size={18} fill="#B99A55" color="#B99A55" />)}
            </div>
            <p>PROTOTYPE PLACEHOLDER HIGHLIGHTS</p>
          </div>
        </motion.div>

        {/* Scrollytelling Content */}
        <div className="reviews-carousel relative-wrapper">

          <div className="review-content-col gsap-text-wrap cr-text-col">
            {reviews.map((review, index) => (
              <div
                key={review.id}
                className="review-text-anim gsap-item gap-8"
                style={{
                  opacity: index === 0 ? 1 : 0,
                  visibility: index === 0 ? 'visible' : 'hidden'
                }}
              >
                <div className="review-author-stars">
                  <div className="stars-flex">
                    {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="var(--text-primary)" color="var(--text-primary)" />)}
                  </div>
                  <span className="author-name">{review.author}, {review.title}</span>
                </div>
                <h3 className="review-quote-large m-0">
                  "{review.quote}"
                </h3>
              </div>
            ))}
          </div>

          <div className="review-product-col gsap-img-wrap">
            {reviews.map((review, index) => {
              const relatedProduct = products.find(p => p.id === review.productId) || products[0];
              return (
                <div key={review.id} className="gsap-item gap-4" style={{ zIndex: index, pointerEvents: 'none' }}>
                  <div
                    className="review-product-image-wrap review-img-anim mx-auto"
                    style={{
                      opacity: index === 0 ? 1 : 0,
                      visibility: index === 0 ? 'visible' : 'hidden',
                      position: 'relative',
                      overflow: 'hidden',
                      pointerEvents: 'auto',
                      aspectRatio: '1 / 1',
                      width: '100%',
                      maxWidth: '320px',
                      transform: 'none'
                    }}
                  >
                    <img
                      src={relatedProduct.image}
                      alt={relatedProduct.name}
                      className="cr-main-img"
                      style={{
                        position: 'absolute',
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        transition: 'opacity 0.4s ease',
                        zIndex: 2
                      }}
                    />
                    <img
                      src={relatedProduct.hoverImage || '/products/golden-elixir-sachets.webp'}
                      alt={`${relatedProduct.name} placeholder`}
                      className="cr-hover-img"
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
                  <div
                    className="review-product-details review-info-anim h-[80px] mx-auto w-full"
                    style={{
                      opacity: index === 0 ? 1 : 0,
                      visibility: index === 0 ? 'visible' : 'hidden',
                      maxWidth: '320px',
                      transform: 'none'
                    }}
                  >
                    <h4>{relatedProduct.name}</h4>
                    <p className="rp-subtitle">{relatedProduct.subtitle}</p>
                    <p className="rp-price">₹{relatedProduct.price || 600}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Navigation Buttons */}
          <div className="cr-nav-buttons">
            <button 
              className="cr-nav-btn"
              onClick={handlePrev}
            >
              <ArrowLeft size={20} />
            </button>
            <button 
              className="cr-nav-btn"
              onClick={handleNext}
            >
              <ArrowRight size={20} />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
};

export default ClinicalReviews;
