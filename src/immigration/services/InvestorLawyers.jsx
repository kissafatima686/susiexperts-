import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import SuccessSection from '../../components/SuccessSection';
import TestimonialsSection from '../../components/TestimonialsSection';
import BottomCtaBanner from '../../components/BottomCtaBanner';
import './InvestorLawyers.css';

export default function InvestorLawyers() {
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
    <div className="investor-lawyers-page">
      {/* Hero Section matching exact colombohurdlaw.com practice-hero specifications */}
      <section className="practice-hero-banner">
        <div className="practice-hero-container">
          <div className="practice-hero-content">
            <h1 className="practice-hero-title">
              Investor Visa Lawyers for Entrepreneurs &amp; Global Investors
            </h1>
            <p className="practice-hero-description">
              At Colombo &amp; Hurd, we guide individuals and businesses through the complexities of U.S. Investor visas, including E-2 Treaty Investor Visas and EB-5 Immigrant Investor Visas. Our experienced attorneys develop tailored strategies aligned with your business goals, managing everything from approvals to renewals, to give you the freedom to pursue your business goals within the United States.
            </p>
            <p className="practice-hero-description hero-desc-p2">
              With one-on-one support and advanced technology, we keep you informed and your case on track — so you can focus on growing your investments while we handle your path to the U.S.
            </p>
          </div>
        </div>
      </section>

      {/* Ways We Can Help Section */}
      <section className={`ways-we-help-section ${isWaysVisible ? 'in-view' : ''}`} ref={waysSectionRef}>
        <div className="ways-we-help-container">
          <h2 className="ways-we-help-heading">Ways We Can Help</h2>

          <div className="ways-grid">
            
            {/* Column 1: Permanent Residence (Green Card) Visas */}
            <div className="ways-column">
              <h3 className="ways-column-title">Permanent Residence (Green Card) Visas</h3>
              
              <div className="visa-item-card visa-card-delay-1">
                <Link to="/immigration/eb-5-visa" className="visa-item-header">
                  <span className="visa-item-title">EB-5 Visa</span>
                  <div className="visa-arrow-circle">
                    <svg className="visa-arrow-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="7" y1="17" x2="17" y2="7"></line>
                      <polyline points="7 7 17 7 17 17"></polyline>
                    </svg>
                  </div>
                </Link>
                <p className="visa-item-description">
                  For Immigrant Investors
                </p>
              </div>
            </div>

            {/* Column 2: Non-Immigrant Visas */}
            <div className="ways-column">
              <h3 className="ways-column-title">Non-Immigrant Visas</h3>

              <div className="visa-item-card visa-card-delay-2">
                <Link to="/immigration/e-2-visa" className="visa-item-header">
                  <span className="visa-item-title">E-2 Visa</span>
                  <div className="visa-arrow-circle">
                    <svg className="visa-arrow-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="7" y1="17" x2="17" y2="7"></line>
                      <polyline points="7 7 17 7 17 17"></polyline>
                    </svg>
                  </div>
                </Link>
                <p className="visa-item-description">
                  For Treaty Investors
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
            Why Choose Colombo &amp; Hurd's Investor Visa Attorneys
          </h2>

          <div className="why-choose-lawyers-list">
            <div className="why-choose-lawyers-item why-card-delay-1">
              <h3 className="why-choose-item-title">
                Proven Experience with Investor Visas
              </h3>
              <p className="why-choose-item-desc">
                Our experienced attorneys have a strong track record representing investors seeking U.S. visas to conduct business, manage investments, or work for a U.S. branch or subsidiary.
              </p>
            </div>

            <div className="why-choose-lawyers-item why-card-delay-2">
              <h3 className="why-choose-item-title">
                Full-Service Legal Support
              </h3>
              <p className="why-choose-item-desc">
                We handle all corporate and immigration filings on your behalf, ensuring compliance and maximizing long-term success.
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
