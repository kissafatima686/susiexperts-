import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import './StrategicSection.css';

const strategicCards = [
  {
    title: 'Immigration for Professionals',
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80',
    link: '/immigration/business-immigration-lawyers'
  },
  {
    title: 'Immigration for Investors',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80',
    link: '/immigration/investor-visa-lawyers'
  },
  {
    title: 'Federal Immigration Litigation',
    image: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=800&q=80',
    link: '/immigration/federal-immigration-litigation'
  },
  {
    title: 'Corporate Concierge Immigration Services',
    image: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=800&q=80',
    link: '/immigration/corporate-concierge'
  }
];

export default function StrategicSection() {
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
    <section className={`strategic-section ${isVisible ? 'in-view' : ''}`} ref={sectionRef}>
      {/* Background Watermark Crest */}
      <div className="strategic-watermark" aria-hidden="true">
        <svg viewBox="0 0 300 300" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="150" cy="150" r="130" stroke="rgba(255,255,255,0.85)" strokeWidth="32" />
          <path d="M100 150H200" stroke="rgba(255,255,255,0.85)" strokeWidth="32" strokeLinecap="round" />
        </svg>
      </div>

      <div className="strategic-container">
        {/* Top 2-Column Header */}
        <div className="strategic-header-grid">
          
          {/* Heading: Slides Left to Right */}
          <div className="strategic-title-col slide-from-left">
            <h2 className="strategic-title">
              Strategic Immigration Built for Today&apos;s Adjudication Standards
            </h2>
          </div>

          {/* Description Text: Slides Right to Left */}
          <div className="strategic-desc-col slide-from-right">
            <p className="strategic-description">
              High-skilled immigration requires more than meeting baseline requirements. USCIS evaluates not only eligibility, but how your work, impact, and career trajectory are presented under current adjudication standards. We guide professionals, founders, and investors through self-sponsored green cards, investor visas, and complex immigration matters by anticipating how cases are evaluated and presenting evidence in a clear, strategic way.
            </p>
          </div>

        </div>

        {/* 2x2 Grid of Visual Cards: Slides Down to Top */}
        <div className="strategic-cards-grid">
          {strategicCards.map((card, index) => (
            <Link 
              to={card.link} 
              className={`strategic-card slide-from-bottom card-delay-${index + 1}`} 
              key={index}
            >
              <img src={card.image} alt={card.title} className="strategic-card-img" />
              <div className="strategic-card-overlay"></div>
              <div className="strategic-card-content">
                <h3 className="strategic-card-title">{card.title}</h3>
                <div className="strategic-arrow-btn">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="7" y1="17" x2="17" y2="7"></line>
                    <polyline points="7 7 17 7 17 17"></polyline>
                  </svg>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
