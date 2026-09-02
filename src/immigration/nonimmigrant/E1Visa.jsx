import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import RecognitionSection from '../../components/RecognitionSection';
import TestimonialsSection from '../../components/TestimonialsSection';
import BottomCtaBanner from '../../components/BottomCtaBanner';
import './E1Visa.css';

export default function E1Visa() {
  const [openFaqIndex, setOpenFaqIndex] = useState(null);

  const toggleFaq = (index) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  const e1Criteria = [
    { left: "Citizen of Qualifying U.S. Treaty Country", right: "Principal Trade (50%+) Between U.S. & Treaty Nation" },
    { left: "Substantial Trade Volume & Continuous Transactions", right: "Executive, Managerial, or Essential Skills Capacity" },
    { left: "Intent to Depart U.S. Upon Status Expiration", right: "Work Permits (EAD) for Spouses & Dependent Visas for Kids" }
  ];

  const e1Faqs = [
    {
      question: 'What is an E-1 Treaty Trader Visa?',
      answer: 'The E-1 visa allows citizens of countries with which the United States maintains a commercial treaty to enter the U.S. to conduct substantial trade in goods, services, technology, banking, or international transportation.'
    },
    {
      question: 'What qualifies as "substantial trade" for an E-1 visa?',
      answer: 'Substantial trade refers to a continuous flow of sizable international trade transactions over time. While there is no fixed statutory minimum dollar amount, the frequency and monetary volume of trade must be sufficient to support the business.'
    },
    {
      question: 'What is the 50% principal trade requirement?',
      answer: 'USCIS requires that at least 50% of the total international trade volume conducted by the treaty trader enterprise must be between the United States and the designated treaty country.'
    },
    {
      question: 'How long is an E-1 visa valid?',
      answer: 'Initial E-1 visas are typically issued for up to 2 to 5 years (depending on the specific treaty country reciprocity) and can be renewed indefinitely in 2-year increments as long as the trade business continues operating.'
    },
    {
      question: 'Can spouses and children of E-1 visa holders work in the U.S.?',
      answer: 'Spouses of E-1 visa holders receive automatic employment authorization (incident to status) upon entry into the U.S. Unmarried children under 21 can attend school but are not eligible for work permits.'
    },
    {
      question: 'Can essential employees qualify for an E-1 visa?',
      answer: 'Yes! Key executives, managers, and essential employees possessing specialized technical skills crucial to the U.S. operation can qualify for E-1 visas provided they hold the nationality of the treaty country.'
    },
    {
      question: 'How to choose an E-1 immigration lawyer?',
      answer: 'Select an immigration law firm experienced in international trade documentation, treaty country consular filings, and structuring complex cross-border trade flows for USCIS and Department of State approval.'
    }
  ];

  return (
    <div className="e1-visa-page">
      {/* Practice Hero Banner matching media_1788287136490.png */}
      <section className="practice-hero-banner e1-hero-banner">
        <div className="practice-hero-container e1-hero-container">
          <div className="e1-hero-content">
            <h1 className="practice-hero-title e1-hero-title">
              E-1 Visa Lawyers for Treaty Traders
            </h1>
            <p className="practice-hero-description e1-hero-p">
              The E-1 Treaty Trader Visa allows citizens of treaty countries to live and work in the United States by managing substantial international trade. If your country has a qualifying treaty with the U.S., this visa can open the door for you and your family to pursue new business opportunities in America.
            </p>
            <p className="practice-hero-description e1-hero-p">
              At Colombo &amp; Hurd, our experienced immigration attorneys have guided entrepreneurs, executives, and business owners through the E-1 visa process, helping them expand their global business presence.
            </p>
          </div>
        </div>
      </section>

      {/* Recognition / Badges Banner */}
      <RecognitionSection title="More than 20 years of Excellence in Immigration Law" />

      {/* What Is the E-1 Visa? Section */}
      <section className="e1-whatis-section">
        <div className="e1-whatis-container">
          <div className="e1-whatis-grid">
            
            {/* Left Column: Narrative & Features */}
            <div className="e1-whatis-content">
              <h2 className="e1-whatis-heading">What Is the E-1 Visa?</h2>
              
              <p className="e1-whatis-p">
                The E-1 Treaty Trader Visa is a non-immigrant visa designed for nationals of countries that maintain a treaty of commerce and navigation with the United States. To qualify, the applicant or corporate entity must carry on substantial trade, principally (at least 50%) between the United States and the treaty country.
              </p>
              
              <p className="e1-whatis-p">
                Our experienced E-1 visa attorneys assist international business owners, executives, and essential personnel to structure compliant trade operations, prepare consulate filings, and maintain ongoing visa status.
              </p>

              {/* 2x2 Feature Checkmark Grid */}
              <div className="e1-features-grid">
                <div className="e1-feature-item">
                  <span className="feature-check-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </span>
                  <span>Substantial international trade</span>
                </div>

                <div className="e1-feature-item">
                  <span className="feature-check-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </span>
                  <span>Indefinite renewal capability</span>
                </div>

                <div className="e1-feature-item">
                  <span className="feature-check-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </span>
                  <span>Spousal work authorization (EAD)</span>
                </div>

                <div className="e1-feature-item">
                  <span className="feature-check-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </span>
                  <span>No minimum capital investment</span>
                </div>
              </div>

              {/* CTA Button */}
              <div className="e1-whatis-cta">
                <a href="#contact" className="btn-evaluate-pill btn-evaluate-profile">
                  START MY FREE VISA PROFILE REVIEW
                </a>
              </div>
            </div>

            {/* Right Column: Image */}
            <div className="e1-whatis-img-col">
              <div className="e1-img-wrapper">
                <img 
                  src="https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=800&q=80" 
                  alt="International trade and cargo shipping" 
                  className="e1-statue-img" 
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* E-1 Visa Requirements: Do You Qualify? Section */}
      <section className="e1-requirements-section">
        <div className="e1-requirements-container">
          <h2 className="requirements-main-heading">
            E-1 Visa Requirements:<br />Do You Qualify?
          </h2>

          <p className="requirements-intro-p">
            USCIS and U.S. Consulates evaluate E-1 visa applications based on treaty country nationality, substantial trade volume, and principal trade percentage between the U.S. and the treaty nation. Key requirements include:
          </p>

          <div className="criteria-table">
            {e1Criteria.map((row, idx) => (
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
            For more details on each of these criteria, check out our <a href="#contact" className="e1-inline-link">in-depth look into E-1 eligibility criteria</a>.
          </p>

          <div className="requirements-cta-wrapper">
            <a href="#contact" className="btn-evaluate-pill btn-evaluate-profile">
              SEE IF YOU QUALIFY
            </a>
          </div>
        </div>
      </section>

      {/* Achieve Your Immigration Goals Section */}
      <section className="e1-goals-section">
        <div className="e1-goals-container">
          
          <h2 className="goals-main-heading">
            Achieve Your Business Goals with<br />Experienced E-1 Lawyers
          </h2>

          <div className="goals-block">
            <h3 className="goals-h3">Treaty Trader Visa Experts</h3>
            <p className="goals-p">
              We specialize in treaty trader visas like the E-1. Our team provides expert guidance and personalized support to help international traders, business owners, and corporate leaders seamlessly establish and maintain U.S. trade operations.
            </p>
          </div>

          <div className="goals-block">
            <h3 className="goals-h3">Global Reach, Local Support</h3>
            <p className="goals-p">
              With over 450 team members across the U.S., Latin America, and around the globe, we serve treaty country entrepreneurs worldwide with personalized legal representation.
            </p>
          </div>

          <div className="goals-block">
            <h3 className="goals-h3">Strategic, Data-Driven Guidance</h3>
            <p className="goals-p">
              We create a strategy based on your trade invoices, corporate structure, and U.S. Department of State consular guidelines. By leveraging comprehensive trade data, we maximize visa approval rates.
            </p>
          </div>

          <div className="goals-block">
            <h3 className="goals-h3">Exclusive Technology Platform</h3>
            <p className="goals-p">
              Our proprietary client portal gives international business owners 24/7 visibility into case status, secure trade document uploads, and direct communication with their dedicated legal team throughout the E-1 application journey.
            </p>
          </div>

        </div>
      </section>

      {/* Frequently Asked Questions about E-1 Section */}
      <section className="e1-faq-section">
        <div className="e1-faq-container">
          <h2 className="faq-main-heading">
            Frequently Asked Questions about E-1
          </h2>

          <div className="faq-accordion-list">
            {e1Faqs.map((faq, idx) => (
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

      {/* Learn More about E-1 Visas (Resources Section) */}
      <section className="e1-resources-section">
        <div className="e1-resources-container">
          <div className="resources-header">
            <span className="cursive-tag-gold">Resources</span>
            <h2 className="resources-main-heading">
              Learn More about the E-1 Visa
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
                    alt="International business trader" 
                    className="resource-card-img" 
                  />
                </div>
                <div className="resource-card-body">
                  <h3 className="resource-card-title">
                    E-1 Complete Guide: Treaty Countries, Substantial Trade, &amp; Process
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
                    E-1 Requirements: Meeting the 50% Principal International Trade Rule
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
                    What to Expect in E-1 Consular Processing &amp; Extensions in 2026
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
      <section className="e1-news-section">
        <div className="e1-news-container">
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
                    alt="USCIS E-1 Trade Audit" 
                    className="featured-banner-img" 
                  />
                  <div className="featured-banner-overlay">
                    <div className="overlay-content">
                      <h4 className="overlay-h4">Will USCIS Count Your Trade Volume as Substantial?</h4>
                      <p className="overlay-p">What the international trade evidence standard actually requires</p>
                    </div>
                  </div>
                </div>
                <h3 className="featured-card-title">
                  The E-1 Substantial Trade Standard: What USCIS &amp; Consulates Are Evaluating
                </h3>
              </Link>
            </div>

            {/* Right Column: 2 Cards Stack + View All */}
            <div className="news-right-col">
              <div className="news-cards-stack">
                <Link to="/news" className="news-stack-card">
                  <h3 className="stack-card-title">
                    E-1 vs E-2 Visas in 2026: Choosing Between Trade and Investment Pathways
                  </h3>
                </Link>

                <Link to="/news" className="news-stack-card">
                  <h3 className="stack-card-title">
                    E-1 Spousal EAD Rules: Automatic Work Authorization for Treaty Trader Families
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
