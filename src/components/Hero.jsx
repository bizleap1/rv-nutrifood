import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useLenis } from 'lenis/react';

const Hero = () => {
  const lenis = useLenis();
  const videoRef = useRef(null);
  const lastTimeRef = useRef(0);
  const [showOverlay, setShowOverlay] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleTimeUpdate = () => {
      const t = video.currentTime;
      // Reset reveal cleanly when the looping video restarts from the beginning
      if (t < lastTimeRef.current && t < 0.8) {
        setShowOverlay(false);
      } else if (t >= 1.9) {
        setShowOverlay(true);
      }
      lastTimeRef.current = t;
    };

    video.addEventListener('timeupdate', handleTimeUpdate);

    const playPromise = video.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        setShowOverlay(true);
      });
    }

    return () => {
      video.removeEventListener('timeupdate', handleTimeUpdate);
    };
  }, []);

  const handleShopClick = (e) => {
    const target = document.getElementById('shop');
    if (target) {
      e.preventDefault();
      if (lenis) {
        lenis.scrollTo(target, { offset: -50, duration: 1.2 });
      } else {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <section
      className="hero hero-video-section"
      aria-label="RV Nutrifoods Golden Elixir Hero"
    >
      <div className="hero-video-stage">
        <video
          ref={videoRef}
          className="hero-showcase-media"
          src="/videos/hero_showcase.mp4"
          poster="/videos/hero_showcase_first.webp"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          width={1280}
          height={646}
          aria-label="Golden Elixir showcase animation"
        />

        <h1 className={`hero-video-title ${showOverlay ? 'is-visible' : ''}`}>
          <span className="hero-title-mask">
            <span className="hero-title-line hero-title-line-1">Rooted in</span>
          </span>
          <span className="hero-title-mask hero-title-mask-2">
            <span className="hero-title-rule" aria-hidden="true" />
            <span className="hero-title-line hero-title-line-2">Meghalaya</span>
          </span>
        </h1>

        <Link
          to="/#shop"
          onClick={handleShopClick}
          className={`hero-video-btn hero-video-btn-shop ${showOverlay ? 'is-visible' : ''}`}
        >
          Shop Now
        </Link>

        <Link
          to="/about-contact"
          className={`hero-video-btn hero-video-btn-about ${showOverlay ? 'is-visible' : ''}`}
        >
          About Us
        </Link>
      </div>
    </section>
  );
};

export default Hero;
