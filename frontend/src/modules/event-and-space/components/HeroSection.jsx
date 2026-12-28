import React, { useRef, useEffect, useState } from 'react';
import { optimizeImageUrl } from '../utils/eventUtils';
import bay07Photo from '../assets/bay-07.jpeg';

const SLIDE_DURATION_MS = 4500;

const DEFAULT_SETTINGS = {
  heroMediaType: 'default',
  heroImageUrl: '',
  heroImages: [],
  heroVideoUrl: '',
  heroTitle: 'Where innovation meets community and culture.',
  heroSubtitle:
    "Be part of Sri Lanka's largest innovation ecosystem to make an impact.",
};

export default function HeroSection({ children }) {
  const videoRef = useRef(null);
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [settings, setSettings] = useState(() => {
    try {
      const cached = localStorage.getItem('eventhub_hero_settings');
      if (cached) {
        const parsed = JSON.parse(cached);
        if (parsed.heroImageUrl === '/home.jpeg' || parsed.heroTitle === 'Where Innovation Meets Community and Creativity.') {
          return DEFAULT_SETTINGS;
        }
        return parsed;
      }
      return DEFAULT_SETTINGS;
    } catch {
      return DEFAULT_SETTINGS;
    }
  });

  const fetchSettings = async () => {
    try {
      const res = await fetch('/api/settings/hero');
      const data = await res.json();
      if (data.success && data.data) {
        setSettings(data.data);
        localStorage.setItem('eventhub_hero_settings', JSON.stringify(data.data));
      }
    } catch {
      // Use fallback cached settings
    }
  };

  useEffect(() => {
    fetchSettings();

    const handleUpdate = (e) => {
      if (e.detail) {
        setSettings(e.detail);
      } else {
        fetchSettings();
      }
    };

    window.addEventListener('hero_settings_updated', handleUpdate);
    return () => window.removeEventListener('hero_settings_updated', handleUpdate);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    // Keep Bay 07 visible for one slide before the configured video starts.
    const timer = setTimeout(() => video.play().catch(() => {}), SLIDE_DURATION_MS);
    return () => clearTimeout(timer);
  }, [settings.heroMediaType, settings.heroVideoUrl]);

  const configuredImages = (Array.isArray(settings.heroImages) && settings.heroImages.length > 0)
    ? settings.heroImages
    : (settings.heroImageUrl ? [settings.heroImageUrl] : []);
  const heroImagesList = [bay07Photo, ...configuredImages.filter((url) => url && url !== bay07Photo)];

  const isImageMode = settings.heroMediaType === 'image';
  const isCustomVideoMode = settings.heroMediaType === 'video' && Boolean(settings.heroVideoUrl);

  // Auto transition photos one by one every 4.5 seconds
  useEffect(() => {
    if (isImageMode && heroImagesList.length > 1) {
      const timer = setInterval(() => {
        setCurrentSlideIndex((prev) => (prev + 1) % heroImagesList.length);
      }, SLIDE_DURATION_MS);
      return () => clearInterval(timer);
    }
  }, [isImageMode, heroImagesList.length]);

  // Keep index within bounds if photos count changes
  useEffect(() => {
    if (currentSlideIndex >= heroImagesList.length) {
      setCurrentSlideIndex(0);
    }
  // oxlint-disable-next-line react-hooks/exhaustive-deps
  }, [heroImagesList.length]);

  return (
    <section className="hero-custom-section" id="hero-section">
      {/* Background Layer (Video or Custom Image Slideshow) */}
      <div className="hero-video-wrapper">
        {isImageMode ? (
          <div className="hero-slideshow-container" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', overflow: 'hidden' }}>
            {heroImagesList.map((imgUrl, index) => (
              <div
                key={`${imgUrl}-${index}`}
                className={`hero-slide-layer ${index === currentSlideIndex ? 'active' : ''}`}
                style={{
                  position: 'absolute',
                  inset: 0,
                  width: '100%',
                  height: '100%',
                  opacity: index === currentSlideIndex ? 1 : 0,
                  transform: index === currentSlideIndex ? 'scale(1.04)' : 'scale(1.0)',
                  transition: 'opacity 1.2s cubic-bezier(0.4, 0, 0.2, 1), transform 6s ease-out',
                  zIndex: index === currentSlideIndex ? 1 : 0,
                  pointerEvents: 'none',
                }}
              >
                <img
                  src={optimizeImageUrl(imgUrl, 1600)}
                  alt={index === 0 ? 'Bay 07 at TRACE Expert City' : `Hero Banner Photo ${index + 1}`}
                  className="hero-image-element"
                  loading={index === 0 ? 'eager' : 'lazy'}
                  fetchPriority={index === 0 ? 'high' : 'auto'}
                  decoding="async"
                  onError={(e) => {
                    e.currentTarget.style.opacity = 0;
                  }}
                  style={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    minWidth: '100%',
                    minHeight: '100%',
                    width: '100%',
                    height: '100%',
                    transform: 'translate(-50%, -50%)',
                    objectFit: 'cover',
                    objectPosition: 'center',
                  }}
                />
              </div>
            ))}
          </div>
        ) : (
          <video
            ref={videoRef}
            key={isCustomVideoMode ? settings.heroVideoUrl : 'default'}
            className="hero-video-element video-ready"
            poster={bay07Photo}
            loop
            muted
            playsInline
            preload="none"
          >
            {isCustomVideoMode
              ? <source src={settings.heroVideoUrl} />
              : <source src={import.meta.env.VITE_HERO_VIDEO_URL || '/trace-video.mp4'} type="video/mp4" />}
          </video>
        )}

        <div className="trace-photo-shade" aria-hidden="true" />

        {/* Slideshow Arrow Navigation & Dot Indicators */}
        {isImageMode && heroImagesList.length > 1 && (
          <div className="hero-slideshow-controls" style={{ zIndex: 10 }}>
            <button
              type="button"
              className="hero-slide-arrow hero-slide-arrow-prev"
              onClick={() => setCurrentSlideIndex((prev) => (prev - 1 + heroImagesList.length) % heroImagesList.length)}
              title="Previous photo"
              aria-label="Previous photo"
            >
              <i className="fa-solid fa-chevron-left"></i>
            </button>
            <button
              type="button"
              className="hero-slide-arrow hero-slide-arrow-next"
              onClick={() => setCurrentSlideIndex((prev) => (prev + 1) % heroImagesList.length)}
              title="Next photo"
              aria-label="Next photo"
            >
              <i className="fa-solid fa-chevron-right"></i>
            </button>

            {/* Slider Dots Indicator Bar */}
            <div className="hero-slider-indicator-bar">
              <div className="hero-slider-dots-row">
                {heroImagesList.map((_, dotIdx) => (
                  <button
                    key={dotIdx}
                    type="button"
                    className={`hero-slider-dot-btn ${dotIdx === currentSlideIndex ? 'active' : ''}`}
                    onClick={() => setCurrentSlideIndex(dotIdx)}
                    title={`View photo ${dotIdx + 1}`}
                    aria-label={`View photo ${dotIdx + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="section-container hero-custom-container">
        {/* Hero Content Area */}
        <div className="hero-custom-content">
          <h1 className="hero-custom-title">{settings.heroTitle || DEFAULT_SETTINGS.heroTitle}</h1>
          <p className="hero-custom-subtitle">
            {settings.heroSubtitle || DEFAULT_SETTINGS.heroSubtitle}
          </p>
          {children}
        </div>
      </div>
    </section>
  );
}
