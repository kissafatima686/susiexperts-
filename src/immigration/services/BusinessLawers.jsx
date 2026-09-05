import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import SuccessSection from '../../components/SuccessSection';
import TestimonialsSection from '../../components/TestimonialsSection';
import BottomCtaBanner from '../../components/BottomCtaBanner';
import './BusinessLawers.css';

export default function BusinessLawers() {
  const waysSectionRef = useRef(null);
  const whySectionRef = useRef(null);
  const [isWaysVisible, setIsWaysVisible] = useState(false);
  const [isWhyVisible, setIsWhyVisible] = useState(false);

  useEffect(() => {
    const observerWays = new IntersectionObserver(
      ([entry]) => {
        setIsWaysVisible(entry.isIntersecting);
      },
      { threshold: 0.1 }
    );

    const observerWhy = new IntersectionObserver(
      ([entry]) => {
        setIsWhyVisible(entry.isIntersecting);
      },
      { threshold: 0.1 }
    );

    if (waysSectionRef.current) observerWays.observe(waysSectionRef.current);
    if (whySectionRef.current) observerWhy.observe(whySectionRef.current);

    return () => {
      if (waysSectionRef.current) observerWays.unobserve(waysSectionRef.current);
      if (whySectionRef.current) observerWhy.unobserve(whySectionRef.current);
    };
  }, []);

  return (
    <div className="business-lawyers-page">
      {/* Hero Section matching exact colombohurdlaw.com practice-hero specifications */}
      <section className="practice-hero-banner">
        <div className="practice-hero-container">
          <div className="practice-hero-content">
            <h1 className="practice-hero-title">
              Employment-Based &amp; Business Immigration Lawyers
            </h1>
            <p className="practice-hero-description">
              Looking to work in the U.S. or hire global talent? With many employment-based visa options available, choosing the right one is key. At Colombo &amp; Hurd, we provide prompt, precise immigration services tailored to both individuals and employers. Our experienced immigration attorneys use advanced technology to ensure every petition is accurate and timely. Whether you're pursuing new opportunities or building your team, we're here to guide you every step of the way.
            </p>
          </div>
        </div>
      </section>

      {/* Ways We Help Section */}
      <section className={`ways-we-help-section ${isWaysVisible ? 'in-view' : ''}`} ref={waysSectionRef}>
        <div className="ways-we-help-container">
          <h2 className="ways-we-help-heading">Ways We Help</h2>

          <div className="ways-grid">
            
            {/* Sub-Column 1: Permanent Residence (Green Card) Visas */}
            <div className="ways-column">
              <h3 className="ways-column-title">Permanent Residence (Green Card) Visas</h3>
              
              <div className="visa-item-card visa-card-delay-1">
                <Link to="/immigration/eb-1a-visa" className="visa-item-header">
                  <span className="visa-item-title">EB-1A Visa</span>
                  <div className="visa-arrow-circle">
                    <svg className="visa-arrow-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="7" y1="17" x2="17" y2="7"></line>
                      <polyline points="7 7 17 7 17 17"></polyline>
                    </svg>
                  </div>
                </Link>
                <p className="visa-item-description">
                  For individuals with extraordinary ability in science, art, education, business, or athletics
                </p>
              </div>

              <div className="visa-item-card visa-card-delay-2">
                <Link to="/immigration/eb-2-niw-visa" className="visa-item-header">
                  <span className="visa-item-title">EB-2 NIW Visa</span>
                  <div className="visa-arrow-circle">
                    <svg className="visa-arrow-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="7" y1="17" x2="17" y2="7"></line>
                      <polyline points="7 7 17 7 17 17"></polyline>
                    </svg>
                  </div>
                </Link>
                <p className="visa-item-description">
                  For advanced degree professionals whose work benefits U.S. national interest
                </p>
              </div>
            </div>

            {/* Sub-Column 2: Non-Immigrant Visas */}
            <div className="ways-column">
              <h3 className="ways-column-title">Non-Immigrant Visas</h3>

              <div className="visa-item-card visa-card-delay-3">
                <Link to="/immigration/o-1-visas" className="visa-item-header">
                  <span className="visa-item-title">O-1 Visas</span>
                  <div className="visa-arrow-circle">
                    <svg className="visa-arrow-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="7" y1="17" x2="17" y2="7"></line>
                      <polyline points="7 7 17 7 17 17"></polyline>
                    </svg>
                  </div>
                </Link>
                <p className="visa-item-description">
                  For individuals with extraordinary ability in sciences, arts, education, business, or entertainment
                </p>
              </div>

              <div className="visa-item-card visa-card-delay-4">
                <Link to="/immigration/l-1-visas" className="visa-item-header">
                  <span className="visa-item-title">L-1 Visas (L-1A &amp; L-1B)</span>
                  <div className="visa-arrow-circle">
                    <svg className="visa-arrow-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="7" y1="17" x2="17" y2="7"></line>
                      <polyline points="7 7 17 7 17 17"></polyline>
                    </svg>
                  </div>
                </Link>
                <p className="visa-item-description">
                  For intracompany transferees in managerial or specialized knowledge roles
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Why Choose Section */}
      <section className={`why-choose-lawyers-section ${isWhyVisible ? 'in-view' : ''}`} ref={whySectionRef}>
        <div className="why-choose-lawyers-container">
          <h2 className="why-choose-lawyers-title">
            Why Choose Colombo &amp; Hurd's Employment-Based &amp; Business Immigration Lawyers
          </h2>

          <div className="why-choose-lawyers-list">
            <div className="why-choose-lawyers-item why-card-delay-1">
              <h3 className="why-choose-item-title">
                Proven Experience with Expertise of a Former USCIS Officer
              </h3>
              <p className="why-choose-item-desc">
                Our team of U.S.-licensed attorneys from top law schools has helped thousands achieve their immigration goals. With a former 13-year U.S. immigration officer on our team, we bring invaluable expertise to your case.
              </p>
            </div>

            <div className="why-choose-lawyers-item why-card-delay-2">
              <h3 className="why-choose-item-title">
                Strategic, Data-Driven Guidance
              </h3>
              <p className="why-choose-item-desc">
                We create a strategy based on your background, career goals, and evolving immigration policies. By leveraging comprehensive USCIS data and staying current on trends, we maximize your chances of success with a customized approach.
              </p>
            </div>

            <div className="why-choose-lawyers-item why-card-delay-3">
              <h3 className="why-choose-item-title">
                Exclusive Technology Platform
              </h3>
              <p className="why-choose-item-desc">
                Our proprietary case management system keeps your case moving efficiently, providing clear updates and next steps—giving you confidence and control throughout your journey.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Success / Featured Case Study & Media Mentions Section */}
      <SuccessSection />

      {/* Testimonials Section */}
      <TestimonialsSection />

      {/* Bottom CTA Banner Section */}
      <BottomCtaBanner />

    </div>
  );
}
