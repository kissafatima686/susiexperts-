import React from 'react';
import './BottomCtaBanner.css';

export default function BottomCtaBanner() {
  return (
    <section className="bottom-cta-banner">
      {/* Cinematic Background Image */}
      <img 
        src="https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=1920&q=80" 
        alt="Live and Work in the U.S." 
        className="bottom-cta-bg-img"
      />
      <div className="bottom-cta-overlay"></div>

      <div className="bottom-cta-content">
        <h2 className="bottom-cta-title">
          Start Your Journey to Live &amp; Work in the U.S.
        </h2>
        <a href="#contact" className="btn-bottom-cta">
          SEE HOW WE CAN HELP
        </a>
      </div>
    </section>
  );
}
