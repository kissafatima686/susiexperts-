import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import './SuccessSection.css';

export default function SuccessSection() {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.15 }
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
    <section className={`success-section ${isVisible ? 'in-view' : ''}`} id="cases" ref={sectionRef}>
      <div className="success-container">
        
        {/* Top Header with Cursive Calligraphy */}
        <div className="success-header">
          <span className="success-cursive">Your Success is our Success</span>
          <h2 className="success-title">Helping Thousands Achieve Their American Dream</h2>
        </div>

        {/* 2-Column Content Grid */}
        <div className="success-main-grid">
          
          {/* Left Column: Media Mentions */}
          <div className="media-mentions-col slide-from-left">
            <div className="media-divider-header">
              <span className="divider-line"></span>
              <span className="divider-text">Media Mentions</span>
              <span className="divider-line"></span>
            </div>

            <div className="media-logos-grid">
              <div className="media-logo-item wsj-logo">THE WALL STREET JOURNAL.</div>
              <div className="media-logo-item abc-logo">
                <span className="abc-badge">abc</span>NEWS
              </div>
              <div className="media-logo-item reuters-logo">
                <span className="reuters-dots">●●</span>REUTERS
              </div>
              <div className="media-logo-item univision-logo">univision</div>
              <div className="media-logo-item fox-logo">
                <span className="fox-box">//FOX</span>NEWS
              </div>
              <div className="media-logo-item telemundo-logo">
                <span className="telemundo-t">T</span>TELEMUNDO
              </div>
              <div className="media-logo-item forbes-logo">Forbes</div>
              <div className="media-logo-item nyt-logo">The New York Times</div>
            </div>
          </div>

          {/* Right Column: Featured Case Study matching media_1788287523719.png */}
          <div className="case-study-col slide-from-right">
            <div className="case-study-wrapper">
              
              <div className="case-study-card">
                
                {/* Top Right "Case Study" Badge Tab */}
                <div className="case-study-badge-tab">Case Study</div>

                {/* Overlapping Graphic Poster Image (Top Left) */}
                <div className="case-poster-overlapping">
                  <div className="poster-graphic-card">
                    <div className="poster-brand-header">
                      <span className="poster-h-icon">H</span>
                      <span className="poster-brand-name">ColomboHurd</span>
                    </div>
                    <div className="poster-title-text">
                      NIW Approved<br />for Dutch<br />Biotech<br />Professional
                    </div>
                    <div className="poster-flag-footer">
                      <img 
                        src="https://images.unsplash.com/photo-1508433957232-3107f5fd5995?auto=format&fit=crop&w=400&q=80" 
                        alt="US Flag banner" 
                        className="poster-flag-img" 
                      />
                    </div>
                  </div>
                </div>

                {/* Right Content */}
                <div className="case-right-content">
                  <h3 className="case-main-title">
                    EB-2 NIW Case Study: Bioinformatics Expert From Netherlands Approval
                  </h3>
                  
                  <p className="case-description-para">
                    Colombo &amp; Hurd Senior Immigration Attorney Vivian Daher highlights the strategic approach used to secure EB-2 NIW approval for a Dutch bioinformatics expert seeking to revolutionize software frameworks for the U.S. biotechnology sector.
                  </p>

                  <div className="case-card-bottom-row">
                    <Link to="/case-studies" className="read-case-action-btn">
                      <span className="read-case-text">Read Case Study</span>
                      <div className="read-case-arrow-circle">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                          <line x1="7" y1="17" x2="17" y2="7"></line>
                          <polyline points="7 7 17 7 17 17"></polyline>
                        </svg>
                      </div>
                    </Link>

                    <div className="case-meta-tags">
                      <span className="meta-tag-role">Computer Scientist</span>
                      <span className="meta-country">
                        <span className="flag-dutch">🇳🇱</span> Netherlands
                      </span>
                    </div>
                  </div>

                </div>

              </div>

              {/* Bottom All Case Studies Link */}
              <div className="all-cases-link-wrap">
                <Link to="/case-studies" className="all-cases-link">
                  <span>All Case Studies</span>
                  <span className="all-cases-arrow">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="7" y1="17" x2="17" y2="7"></line>
                      <polyline points="7 7 17 7 17 17"></polyline>
                    </svg>
                  </span>
                </Link>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
