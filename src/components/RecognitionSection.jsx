import React from 'react';
import './RecognitionSection.css';

export default function RecognitionSection({ 
  title = "More than 20 years of Excellence in Immigration Law",
  subtitle = null 
}) {
  return (
    <section className="recognition-section">
      <div className="recognition-container">
        <h2 className="recognition-title">{title}</h2>
        {subtitle && <p className="recognition-subtitle">{subtitle}</p>}

        <div className="recognition-badges-grid">
          {/* Badge 1: Google 5-Star Rating */}
          <div className="recognition-badge google-badge" title="Google 5-Star Rating">
            <div className="google-content">
              <span className="google-logo-text">Google</span>
              <div className="google-stars">★★★★★</div>
            </div>
          </div>

          {/* Badge 2: BBB A+ Rating */}

          <div className="recognition-badge bbb-badge" title="BBB Accredited Business A+ Rating">
            <div className="bbb-content">
              <div className="bbb-left">
                <svg className="bbb-flame" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C10.5 5 8.5 7.5 8.5 10.5C8.5 12.5 10 14 12 14C14 14 15.5 12.5 15.5 10.5C15.5 7.5 13.5 5 12 2ZM12 16C9 16 6 18.5 6 21.5H18C18 18.5 15 16 12 16Z" />
                </svg>
                <span className="bbb-text">BBB</span>
              </div>
              <div className="bbb-divider"></div>
              <div className="bbb-right">
                <span className="bbb-rating">A+ Rating</span>
              </div>
            </div>
          </div>

          {/* Badge 2: Martindale-Hubbell AV Preeminent */}
          <div className="recognition-badge av-badge" title="Martindale-Hubbell AV Preeminent">
            <div className="av-content">
              <div className="av-top-label">Martindale-Hubbell<sup>&reg;</sup></div>
              <div className="av-main-row">
                <div className="av-crest">AV</div>
                <div className="av-text-col">
                  <div className="av-preeminent">PREEMINENT<sup>&reg;</sup></div>
                  <div className="av-subtext">Peer Rated for Highest Level of Professional Excellence</div>
                </div>
              </div>
            </div>
          </div>

          {/* Badge 3: Super Lawyers */}
          <div className="recognition-badge super-lawyers-badge" title="Rated by Super Lawyers">
            <div className="sl-content">
              <span className="sl-top-label">RATED BY</span>
              <div className="sl-logo-text">Super Lawyers<span className="sl-reg">&reg;</span></div>
            </div>
          </div>

          {/* Badge 4: Chambers and Partners */}
          <div className="recognition-badge chambers-badge" title="Chambers and Partners">
            <div className="chambers-content">
              <span className="chambers-main">Chambers</span>
              <span className="chambers-sub">AND PARTNERS</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
