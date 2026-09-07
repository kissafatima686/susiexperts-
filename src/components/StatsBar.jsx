import React from 'react';
import './StatsBar.css';

export default function StatsBar() {
  return (
    <section className="stats-bar-section">
      <div className="stats-container">
        
        {/* Item 1: Clutch Award Winner with Wreath Badge Image */}
        <div className="stat-block">
          <img src="/clutch-badge.png" alt="Clutch Awards Winner" className="clutch-wreath-img" />
          <div className="stat-text-group">
            <span className="top-label">CLUTCH AWARDS WINNER</span>
            <h3 className="main-stat-title">#1 IMMIGRATION CONSULTANCY</h3>
            <span className="bottom-desc">IN THE UNITED STATES <strong>2024 &amp; 2025</strong></span>
          </div>
        </div>

        <div className="stat-divider"></div>

        {/* Item 2: Clutch Rating */}
        <div className="stat-block">
          <div className="rating-left">
            <div className="stars">★★★★★</div>
            <span className="score">5.0</span>
          </div>
          <div className="rating-right">
            <span className="reviews-count">11 Verified Reviews</span>
            <span className="platform-text">Reviews on <span className="clutch-text-brand">Clutch</span></span>
          </div>
        </div>

        <div className="stat-divider"></div>

        {/* Item 3: Trustpilot Rating */}
        <div className="stat-block">
          <div className="rating-left">
            <div className="stars">★★★★★</div>
            <span className="score">4.6</span>
          </div>
          <div className="rating-right">
            <span className="reviews-count">21 Reviews</span>
            <span className="trustpilot-brand"><span className="tp-star">★</span> Trustpilot</span>
          </div>
        </div>

        <div className="stat-divider"></div>

        {/* Item 4: Approval Rate with Shield Check Icon */}
        <div className="stat-block approval-block">
          <div className="shield-badge-wrapper">
            <span className="shield-icon"></span>
          </div>
          <div className="stat-text-group">
            <h3 className="main-stat-title">98% Approval Rate</h3>
            <span className="bottom-desc">Since 2016</span>
          </div>
        </div>

      </div>
    </section>
  );
}