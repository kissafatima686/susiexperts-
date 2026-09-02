import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import RecognitionSection from '../../components/RecognitionSection';
import TestimonialsSection from '../../components/TestimonialsSection';
import BottomCtaBanner from '../../components/BottomCtaBanner';
import './E2Visa.css';

export default function E2Visa() {
  const [openFaqIndex, setOpenFaqIndex] = useState(null);

  const toggleFaq = (index) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  const e2Criteria = [
    { left: "Citizenship of Qualifying U.S. Treaty Country", right: "Substantial At-Risk Capital Investment (Typically $100K+)" },
    { left: "Active & Real Commercial Enterprise", right: "Non-Marginal Business Creating U.S. Jobs" },
    { left: "50%+ Business Ownership or Operational Control", right: "Work Permits (EAD) for Spouses & Dependent Visas for Kids" }
  ];

  const e2Faqs = [
    {
      question: 'What is an E-2 Treaty Investor Visa?',
      answer: 'The E-2 visa allows nationals of designated treaty countries to live and work in the United States by investing a substantial amount of capital in a real, active U.S. commercial business.'
    },
    {
      question: 'How much money do I need to invest for an E-2 visa?',
      answer: 'While there is no fixed statutory minimum dollar threshold, the investment must be "substantial" relative to the startup or purchase cost of the business (typically $100,000 or more).'
    },
    {
      question: 'What is the E-2 marginality requirement?',
      answer: 'The E-2 business cannot be "marginal"—meaning it must generate significantly more income than necessary to support the investor and their family, or demonstrate a capacity to create jobs for U.S. workers within 5 years.'
    },
    {
      question: 'Can I buy an existing business or start a new company for E-2?',
      answer: 'Both options qualify! You can establish a brand-new U.S. startup, purchase an existing business, or invest in a U.S. franchise operation.'
    },
    {
      question: 'How long is an E-2 visa valid?',
      answer: 'Initial E-2 visas are typically issued for up to 5 years (depending on treaty country reciprocity) and can be extended indefinitely in 2-year increments as long as the U.S. business remains active and operational.'
    },
    {
      question: 'Can the spouse of an E-2 visa holder work in the U.S.?',
      answer: 'Yes! E-2 spouses receive automatic work authorization (incident to status) in the United States upon entry without needing a separate Employment Authorization Document (EAD).'
    },
    {
      question: 'How to choose an E-2 immigration lawyer?',
      answer: 'Select an immigration law firm experienced in E-2 business plans, source of funds verification, franchise investments, and U.S. embassy consular filings.'
    }
  ];

  return (
    <div className="e2-visa-page">
      {/* Practice Hero Banner with 2-Column Grid matching EB-1A */}
      <section className="practice-hero-banner">
        <div className="practice-hero-container">
          <div className="practice-hero-grid">
            
            {/* Left Column: Text & Checkmarks */}
            <div className="practice-hero-content">
              <h1 className="practice-hero-title">
                E-2 Visa Lawyers for<br />Treaty Investors
              </h1>
              <p className="practice-hero-description">
                The E-2 Treaty Investor Visa allows entrepreneurs, business owners, and investors from treaty nations to enter and work in the U.S. by investing a substantial amount of capital in a U.S. commercial enterprise.
              </p>

              <ul className="hero-bullet-list">
                <li className="hero-bullet-item">
                  <span className="green-check-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </span>
                  <span>No fixed minimum investment dollar requirement</span>
                </li>
                <li className="hero-bullet-item">
                  <span className="green-check-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </span>
                  <span>Over 20 years representing global entrepreneurs</span>
                </li>
                <li className="hero-bullet-item">
                  <span className="green-check-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </span>
                  <span>Indefinite renewal capability as long as business operates</span>
                </li>
              </ul>
            </div>

            {/* Right Column: Questionnaire Card */}
            <div className="practice-hero-card-col">
              <div className="questionnaire-card">
                <h3 className="questionnaire-card-title">
                  See if you qualify for E-2—<br />complete our questionnaire.
                </h3>
                <a href="#contact" className="btn-evaluate-pill btn-evaluate-profile">
                  EVALUATE MY PROFILE
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Recognition / Badges Banner */}
      <RecognitionSection title="More than 20 years of Excellence in Immigration Law" />

      {/* What Is the E-2 Visa? Section */}
      <section className="e2-whatis-section">
        <div className="e2-whatis-container">
          <div className="e2-whatis-grid">
            
            {/* Left Column: Narrative & Features */}
            <div className="e2-whatis-content">
              <h2 className="e2-whatis-heading">What Is the E-2 Visa?</h2>
              
              <p className="e2-whatis-p">
                The E-2 Treaty Investor Visa is a non-immigrant visa designed for foreign investors who are nationals of countries maintaining a treaty of commerce and navigation with the United States. To qualify, the investor must invest a substantial amount of capital in a U.S. enterprise and develop and direct its operations.
              </p>
              
              <p className="e2-whatis-p">
                Our experienced E-2 visa attorneys work closely with founders, business buyers, and corporate investors to structure compliant investments, draft comprehensive 5-year business plans, and ensure successful visa approvals.
              </p>

              {/* 2x2 Feature Checkmark Grid */}
              <div className="e2-features-grid">
                <div className="e2-feature-item">
                  <span className="feature-check-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </span>
                  <span>Substantial capital investment</span>
                </div>

                <div className="e2-feature-item">
                  <span className="feature-check-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </span>
                  <span>Indefinite renewal capability</span>
                </div>

                <div className="e2-feature-item">
                  <span className="feature-check-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </span>
                  <span>Spousal work authorization (EAD)</span>
                </div>

                <div className="e2-feature-item">
                  <span className="feature-check-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </span>
                  <span>Fast processing at U.S. Consulates</span>
                </div>
              </div>

              {/* CTA Button */}
              <div className="e2-whatis-cta">
                <a href="#contact" className="btn-evaluate-pill btn-evaluate-profile">
                  START MY FREE VISA PROFILE REVIEW
                </a>
              </div>
            </div>

            {/* Right Column: Image */}
            <div className="e2-whatis-img-col">
              <div className="e2-img-wrapper">
                <img 
                  src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80" 
                  alt="Entrepreneur managing U.S. business investment" 
                  className="e2-statue-img" 
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* E-2 Visa Requirements: Do You Qualify? Section */}
      <section className="e2-requirements-section">
        <div className="e2-requirements-container">
          <h2 className="requirements-main-heading">
            E-2 Visa Requirements:<br />Do You Qualify?
          </h2>

          <p className="requirements-intro-p">
            USCIS and U.S. Consulates assess E-2 visa petitions based on treaty nationality, substantial at-risk investment capital, real commercial operations, and non-marginality. Key requirements include:
          </p>

          <div className="criteria-table">
            {e2Criteria.map((row, idx) => (
              <div className="criteria-row" key={idx}>
                <div className="criteria-col">
                  <span className="criteria-check">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </span>
                  <span className="criteria-text">{row.left}</span>
                  <span className="criteria-help" title="Click for details">?</span>
                </div>

                <div className="criteria-col">
                  <span className="criteria-check">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </span>
                  <span className="criteria-text">{row.right}</span>
                  <span className="criteria-help" title="Click for details">?</span>
                </div>
              </div>
            ))}
          </div>

          <p className="requirements-footer-text">
            For more details on each of these criteria, check out our <a href="#contact" className="e2-inline-link">in-depth look into E-2 eligibility criteria</a>.
          </p>

          <div className="requirements-cta-wrapper">
            <a href="#contact" className="btn-evaluate-pill btn-evaluate-profile">
              SEE IF YOU QUALIFY
            </a>
          </div>
        </div>
      </section>

      {/* Achieve Your Immigration Goals Section */}
      <section className="e2-goals-section">
        <div className="e2-goals-container">
          
          <h2 className="goals-main-heading">
            Achieve Your Business Goals with<br />Experienced E-2 Lawyers
          </h2>

          <div className="goals-block">
            <h3 className="goals-h3">Treaty Investor Visa Experts</h3>
            <p className="goals-p">
              We specialize in treaty investor visas like the E-2. Our team provides expert guidance and personalized support to help international entrepreneurs, business buyers, and corporate investors successfully build U.S. operations.
            </p>
          </div>

          <div className="goals-block">
            <h3 className="goals-h3">Global Reach, Local Support</h3>
            <p className="goals-p">
              With over 450 team members across the U.S., Latin America, and around the globe, we serve treaty country investors worldwide with personalized legal representation.
            </p>
          </div>

          <div className="goals-block">
            <h3 className="goals-h3">Strategic, Data-Driven Guidance</h3>
            <p className="goals-p">
              We create a strategy based on your capital source, 5-year business plan, and U.S. Department of State consular rules. By leveraging comprehensive business data, we maximize approval odds.
            </p>
          </div>

          <div className="goals-block">
            <h3 className="goals-h3">Exclusive Technology Platform</h3>
            <p className="goals-p">
              Our proprietary client portal gives international investors 24/7 visibility into case status, secure financial document uploads, and direct communication with their dedicated legal team throughout the E-2 petition journey.
            </p>
          </div>

        </div>
      </section>

      {/* Frequently Asked Questions about E-2 Section */}
      <section className="e2-faq-section">
        <div className="e2-faq-container">
          <h2 className="faq-main-heading">
            Frequently Asked Questions about E-2
          </h2>

          <div className="faq-accordion-list">
            {e2Faqs.map((faq, idx) => (
              <div className={`faq-accordion-item ${openFaqIndex === idx ? 'is-open' : ''}`} key={idx}>
                <button className="faq-accordion-header" onClick={() => toggleFaq(idx)}>
                  <span className="faq-question-text">{faq.question}</span>
                  <span className="faq-toggle-icon">
                    {openFaqIndex === idx ? '−' : '+'}
                  </span>
                </button>
                {openFaqIndex === idx && (
                  <div className="faq-accordion-body">
                    <p className="faq-answer-text">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <TestimonialsSection />

      {/* Learn More about E-2 Visas (Resources Section) */}
      <section className="e2-resources-section">
        <div className="e2-resources-container">
          <div className="resources-header">
            <span className="cursive-tag-gold">Resources</span>
            <h2 className="resources-main-heading">
              Learn More about the E-2 Visa
            </h2>
          </div>

          <div className="resources-carousel-wrapper">
            {/* Left Nav Button */}
            <button className="carousel-nav-btn prev" aria-label="Previous resource">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="19" y1="12" x2="5" y2="12"></line>
                <polyline points="12 19 5 12 12 5"></polyline>
              </svg>
            </button>

            <div className="resources-cards-grid">
              <Link to="/resources" className="resource-item-card">
                <div className="resource-card-img-wrap">
                  <img 
                    src="https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=600&q=80" 
                    alt="Investor analyzing business plan" 
                    className="resource-card-img" 
                  />
                </div>
                <div className="resource-card-body">
                  <h3 className="resource-card-title">
                    E-2 Complete Guide: Substantial Investment, Business Plans, &amp; Process
                  </h3>
                  <div className="resource-read-more">
                    <span>Read More</span>
                    <span className="arrow-circle-badge">
                      <svg className="arrow-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="7" y1="17" x2="17" y2="7"></line>
                        <polyline points="7 7 17 7 17 17"></polyline>
                      </svg>
                    </span>
                  </div>
                </div>
              </Link>

              <Link to="/resources" className="resource-item-card">
                <div className="resource-card-img-wrap">
                  <img 
                    src="https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=600&q=80" 
                    alt="Athlete with US flag" 
                    className="resource-card-img" 
                  />
                </div>
                <div className="resource-card-body">
                  <h3 className="resource-card-title">
                    E-2 Requirements: Meeting the Non-Marginality &amp; Job Creation Standards
                  </h3>
                  <div className="resource-read-more">
                    <span>Read More</span>
                    <span className="arrow-circle-badge">
                      <svg className="arrow-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="7" y1="17" x2="17" y2="7"></line>
                        <polyline points="7 7 17 7 17 17"></polyline>
                      </svg>
                    </span>
                  </div>
                </div>
              </Link>

              <Link to="/resources" className="resource-item-card">
                <div className="resource-card-img-wrap">
                  <img 
                    src="https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=600&q=80" 
                    alt="US Visa stamp" 
                    className="resource-card-img" 
                  />
                </div>
                <div className="resource-card-body">
                  <h3 className="resource-card-title">
                    Transitioning from E-2 Visa to EB-5 or EB-2 NIW Green Card in 2026
                  </h3>
                  <div className="resource-read-more">
                    <span>Read More</span>
                    <span className="arrow-circle-badge">
                      <svg className="arrow-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="7" y1="17" x2="17" y2="7"></line>
                        <polyline points="7 7 17 7 17 17"></polyline>
                      </svg>
                    </span>
                  </div>
                </div>
              </Link>
            </div>

            {/* Right Nav Button */}
            <button className="carousel-nav-btn next" aria-label="Next resource">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </button>
          </div>
        </div>
      </section>

      {/* Insights & News Section */}
      <section className="e2-news-section">
        <div className="e2-news-container">
          <div className="news-header">
            <span className="cursive-tag-script">Insights &amp;</span>
            <h2 className="news-main-heading">News</h2>
          </div>

          <div className="news-grid-2col">
            {/* Left Column: Featured Card */}
            <div className="news-left-col">
              <Link to="/news" className="news-featured-card">
                <div className="featured-banner-wrap">
                  <img 
                    src="https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=800&q=80" 
                    alt="USCIS E-2 Source of Funds Audit" 
                    className="featured-banner-img" 
                  />
                  <div className="featured-banner-overlay">
                    <div className="overlay-content">
                      <h4 className="overlay-h4">Will USCIS Count Your Capital as Substantial &amp; At-Risk?</h4>
                      <p className="overlay-p">What the E-2 investment evidence standard actually requires</p>
                    </div>
                  </div>
                </div>
                <h3 className="featured-card-title">
                  The E-2 Investment Capital Standard: What USCIS &amp; Consulates Are Evaluating
                </h3>
              </Link>
            </div>

            {/* Right Column: 2 Cards Stack + View All */}
            <div className="news-right-col">
              <div className="news-cards-stack">
                <Link to="/news" className="news-stack-card">
                  <h3 className="stack-card-title">
                    E-2 Franchises in 2026: Why Buying a U.S. Franchise Offers Higher Visa Approval Rates
                  </h3>
                </Link>

                <Link to="/news" className="news-stack-card">
                  <h3 className="stack-card-title">
                    E-2 Spousal Work Authorization: Automatic Employment Rights for Investor Spouses
                  </h3>
                </Link>
              </div>

              <div className="news-view-all-wrap">
                <Link to="/news" className="news-view-all-link">
                  <span>View All</span>
                  <span className="arrow-circle">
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
      </section>

      {/* Bottom CTA Banner */}
      <BottomCtaBanner />

    </div>
  );
}
