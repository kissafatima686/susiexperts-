import React, { useEffect, useRef, useState } from 'react';
import './InsightsSection.css';

export default function InsightsSection() {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      {
        threshold: 0.15
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <section className={`insights-section ${isVisible ? 'in-view' : ''}`} id="resources" ref={sectionRef}>
      <div className="insights-container">
        
        {/* Top Header with Cursive Calligraphy */}
        <div className="insights-header">
          <span className="insights-cursive">Insights &amp;</span>
          <h2 className="insights-title">Resources</h2>
        </div>

        {/* 2-Column Content Grid with Slide Animations */}
        <div className="insights-grid">
          
          {/* Left Column: Slides from Left to Right */}
          <div className="insights-featured-col slide-from-left">
            <a href="#resources" className="featured-article-card">
              <div className="featured-img-wrap">
                <img 
                  src="https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=800&q=80" 
                  alt="Federal Court Ruling" 
                  className="featured-article-img"
                />
                <div className="featured-img-overlay"></div>
                <div className="featured-img-badge-content">
                  <span className="featured-brand-tag">SUSI Experts &amp; Partners</span>
                  <h4 className="featured-badge-title">
                    75-Country Visa Ban Struck Down by Immigration Experts and Coalition Partners
                  </h4>
                </div>
              </div>
              <h3 className="featured-article-headline">
                Federal Court Strikes Down 75-Country Immigrant Visa Ban in Case Brought by Immigration Experts and Coalition Partners
              </h3>
            </a>
          </div>

          {/* Right Column: Slides from Right to Left */}
          <div className="insights-list-col slide-from-right">
            <div className="resource-cards-stack">
              
              <a href="#resources" className="resource-card">
                <h3 className="resource-card-title">E-2 Visa for South Korean Investors</h3>
                <span className="resource-card-arrow">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="7" y1="17" x2="17" y2="7"></line>
                    <polyline points="7 7 17 7 17 17"></polyline>
                  </svg>
                </span>
              </a>

              <a href="#resources" className="resource-card">
                <h3 className="resource-card-title">
                  E-2 Employees of Treaty Investors: Eligibility and Visa Requirements
                </h3>
                <span className="resource-card-arrow">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="7" y1="17" x2="17" y2="7"></line>
                    <polyline points="7 7 17 7 17 17"></polyline>
                  </svg>
                </span>
              </a>

            </div>

            {/* View All Link */}
            <div className="insights-view-all-wrap">
              <a href="#resources" className="insights-view-all-link">
                View All
                <span className="view-all-arrow-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="7" y1="17" x2="17" y2="7"></line>
                    <polyline points="7 7 17 7 17 17"></polyline>
                  </svg>
                </span>
              </a>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
