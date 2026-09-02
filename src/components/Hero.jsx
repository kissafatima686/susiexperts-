import React, { useState, useEffect } from 'react';
import './Hero.css';

const sliderImages = [
  {
    url: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1920&q=85',
    alt: 'Technology Innovator and Professional'
  },
  {
    url: 'https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=1920&q=85',
    alt: 'U.S. Capitol and Supreme Court'
  },
  {
    url: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1920&q=85',
    alt: 'Global Executives Collaborating'
  },
  {
    url: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=1920&q=85',
    alt: 'Biotech Scientist in Laboratory'
  },
  {
    url: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1920&q=85',
    alt: 'Modern Architecture and Global Hub'
  }
];

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    if (!isPlaying) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % sliderImages.length);
    }, 5500);

    return () => clearInterval(interval);
  }, [isPlaying]);

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  const togglePlay = () => {
    setIsPlaying((prev) => !prev);
  };

  return (
    <section className="hero-section" id="home">
      {/* 5-Image Smooth Crossfade Slider */}
      <div className="hero-slider-wrapper">
        {sliderImages.map((slide, index) => (
          <div
            key={index}
            className={`hero-slide-item ${index === currentSlide ? 'active' : ''}`}
          >
            <img src={slide.url} alt={slide.alt} className="hero-bg-img" />
          </div>
        ))}
      </div>

      {/* Cinematic Midnight Navy Gradient Overlay */}
      <div className="hero-overlay"></div>

      {/* Constant Elegant Text Content */}
      <div className="hero-content-container">
        <span className="hero-subtitle">U.S. Immigration Consultancy &amp; Visa Experts</span>
        
        <h1 className="hero-main-title">
          For the World&apos;s Best and Brightest
        </h1>

        <p className="hero-lead-text">
          For professionals, founders, and researchers, immigration is one of the most consequential decisions you&apos;ll make. It shapes your career, your family&apos;s stability, and your future in the United States.
        </p>

        <p className="hero-desc-text">
          At SUSI Visa Experts, our immigration specialists draw on proven experience across thousands of EB-2 NIW, EB-1, and investor petitions. Backed by strategic case preparation and direct guidance at every stage, we anticipate adjudication standards to present your strongest possible case.
        </p>

        <div className="hero-btn-wrap">
          <a href="#contact" className="btn-hero-white-pill">
            SEE HOW WE CAN HELP
          </a>
        </div>
      </div>

      {/* Bottom Slider Pagination Dots & Pause Button */}
      <div className="hero-slider-controls">
        <div className="hero-dots-group">
          {sliderImages.map((_, index) => (
            <button
              key={index}
              className={`hero-dot-btn ${index === currentSlide ? 'active' : ''}`}
              onClick={() => goToSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        <button 
          className="hero-pause-btn" 
          onClick={togglePlay}
          aria-label={isPlaying ? 'Pause slider' : 'Play slider'}
        >
          {isPlaying ? (
            <span className="pause-bars">❚❚</span>
          ) : (
            <span className="play-triangle">▶</span>
          )}
        </button>
      </div>
    </section>
  );
}