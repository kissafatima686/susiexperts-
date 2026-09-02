import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import RecognitionSection from '../../components/RecognitionSection';
import TestimonialsSection from '../../components/TestimonialsSection';
import BottomCtaBanner from '../../components/BottomCtaBanner';
import './L1Visa.css';

export default function L1Visa() {
  const [openFaqIndex, setOpenFaqIndex] = useState(null);

  const toggleFaq = (index) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  const l1Criteria = [
    { left: "Continuous 1 Year Foreign Employment in Past 3 Years", right: "Qualifying U.S. & Foreign Corporate Relationship" },
    { left: "L-1A: Executive or Managerial Capacity (Up to 7 Yrs)", right: "L-1B: Specialized Proprietary Knowledge (Up to 5 Yrs)" },
    { left: "New Office Expansion or Established U.S. Operation", right: "Spouse L-2 Work Authorization (EAD Automatic)" }
  ];

  const l1Faqs = [
    {
      question: 'What is the difference between the L-1A and L-1B visa?',
      answer: 'L-1A is designed for executives and managers (granting up to 7 years maximum stay) and provides a direct path to an EB-1C green card. L-1B is for employees with specialized proprietary knowledge of company products or systems (granting up to 5 years maximum stay).'
    },
    {
      question: 'What corporate relationship is required for an L-1 visa?',
      answer: 'There must be a qualifying relationship between the foreign entity and the U.S. business—such as parent company, branch office, subsidiary, or affiliate with shared ownership and control.'
    },
    {
      question: 'Can a startup or new office file an L-1 visa petition?',
      answer: 'Yes! USCIS permits "New Office" L-1 petitions for foreign companies establishing a U.S. branch or subsidiary, granting an initial 1-year visa approval to launch U.S. operations.'
    },
    {
      question: 'Can an L-1 visa holder\'s spouse work in the U.S.?',
      answer: 'Yes! L-2 spouses are authorized to work in the United States automatically incident to their status upon entry into the U.S. without needing a separate employment authorization document (EAD).'
    },
    {
      question: 'Can L-1A visa holders easily transition to a Green Card?',
      answer: 'Yes! L-1A executives and managers can transition directly to permanent residency via the EB-1C Multinational Executive category without undergoing the lengthy PERM labor certification process.'
    },
    {
      question: 'What is an L-1 Blanket Petition?',
      answer: 'An L-1 Blanket Petition allows qualifying large multinational corporations to transfer eligible managers and specialized knowledge employees directly through U.S. consular interviews without filing individual petitions with USCIS first.'
    },
    {
      question: 'How to choose an L-1 immigration lawyer?',
      answer: 'Select an immigration law firm experienced in corporate structuring, cross-border corporate relationships, business plan review for new office petitions, and robust RFE defense.'
    }
  ];

  return (
    <div className="l1-visa-page">
      {/* Practice Hero Banner with 2-Column Grid */}
      <section className="practice-hero-banner">
        <div className="practice-hero-container">
          <div className="practice-hero-grid">
            
            {/* Left Column: Text & Checkmarks */}
            <div className="practice-hero-content">
              <h1 className="practice-hero-title">
                L-1A &amp; L-1B Visa Lawyers for<br />Intracompany Transferees
              </h1>
              <p className="practice-hero-description">
                The L-1 visa enables multinational companies to transfer key executives, managers (L-1A), or specialized knowledge personnel (L-1B) from a foreign office to a U.S. parent, branch, affiliate, or subsidiary.
              </p>

              <ul className="hero-bullet-list">
                <li className="hero-bullet-item">
                  <span className="green-check-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </span>
                  <span>No annual visa lottery or wage caps</span>
                </li>
                <li className="hero-bullet-item">
                  <span className="green-check-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </span>
                  <span>Over 20 years handling corporate cross-border transfers</span>
                </li>
                <li className="hero-bullet-item">
                  <span className="green-check-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </span>
                  <span>Direct pathway to EB-1C Green Card for L-1A managers</span>
                </li>
              </ul>
            </div>

            {/* Right Column: Questionnaire Card */}
            <div className="practice-hero-card-col">
              <div className="questionnaire-card">
                <h3 className="questionnaire-card-title">
                  See if you qualify for L-1A or L-1B—<br />complete our questionnaire.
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

      {/* What Are the L-1A & L-1B Visas? Section */}
      <section className="l1-whatis-section">
        <div className="l1-whatis-container">
          <div className="l1-whatis-grid">
            
            {/* Left Column: Narrative & Features */}
            <div className="l1-whatis-content">
              <h2 className="l1-whatis-heading">What Are the L-1A &amp; L-1B Visas?</h2>
              
              <p className="l1-whatis-p">
                The L-1 non-immigrant visa category allows foreign companies to expand their business into the United States or transfer existing key personnel to an established U.S. operation. <strong>L-1A visas</strong> cater to executives and managers (up to 7 years stay), while <strong>L-1B visas</strong> apply to key employees with specialized proprietary knowledge (up to 5 years stay).
              </p>
              
              <p className="l1-whatis-p">
                Our experienced L-1 corporate immigration lawyers assist multinational corporations, mid-sized enterprises, and foreign startups with corporate structuring, petition preparation, and seamless transfer logistics.
              </p>

              {/* 2x2 Feature Checkmark Grid */}
              <div className="l1-features-grid">
                <div className="l1-feature-item">
                  <span className="feature-check-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </span>
                  <span>Dual intent allowed</span>
                </div>

                <div className="l1-feature-item">
                  <span className="feature-check-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </span>
                  <span>Automatic work permit for spouses</span>
                </div>

                <div className="l1-feature-item">
                  <span className="feature-check-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </span>
                  <span>No PERM needed for EB-1C Green Card</span>
                </div>

                <div className="l1-feature-item">
                  <span className="feature-check-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </span>
                  <span>15-day Premium Processing</span>
                </div>
              </div>

              {/* CTA Button */}
              <div className="l1-whatis-cta">
                <a href="#contact" className="btn-evaluate-pill btn-evaluate-profile">
                  START MY FREE VISA PROFILE REVIEW
                </a>
              </div>
            </div>

            {/* Right Column: Image */}
            <div className="l1-whatis-img-col">
              <div className="l1-img-wrapper">
                <img 
                  src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80" 
                  alt="Multinational corporate headquarters building" 
                  className="l1-statue-img" 
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* L-1A & L-1B Visa Requirements: Do You Qualify? Section */}
      <section className="l1-requirements-section">
        <div className="l1-requirements-container">
          <h2 className="requirements-main-heading">
            L-1A &amp; L-1B Visa Requirements:<br />Do You Qualify?
          </h2>

          <p className="requirements-intro-p">
            USCIS assesses L-1 petitions based on corporate ownership structure, continuous 1-year prior foreign employment, and qualifying executive, managerial, or specialized knowledge roles. Key requirements include:
          </p>

          <div className="criteria-table">
            {l1Criteria.map((row, idx) => (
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
            For more details on each of these criteria, check out our <a href="#contact" className="l1-inline-link">in-depth look into L-1A &amp; L-1B eligibility criteria</a>.
          </p>

          <div className="requirements-cta-wrapper">
            <a href="#contact" className="btn-evaluate-pill btn-evaluate-profile">
              SEE IF YOU QUALIFY
            </a>
          </div>
        </div>
      </section>

      {/* Achieve Your Immigration Goals Section */}
      <section className="l1-goals-section">
        <div className="l1-goals-container">
          
          <h2 className="goals-main-heading">
            Achieve Your Corporate Goals with<br />Experienced L-1 Lawyers
          </h2>

          <div className="goals-block">
            <h3 className="goals-h3">Corporate Intracompany Transfer Experts</h3>
            <p className="goals-p">
              We specialize in corporate transferee visas like the L-1A and L-1B. Our team provides expert guidance and personalized support to help multinational businesses seamlessly transfer key leaders and technical talent to the United States.
            </p>
          </div>

          <div className="goals-block">
            <h3 className="goals-h3">Global Reach, Local Support</h3>
            <p className="goals-p">
              With over 450 team members across the U.S., Latin America, and around the globe, we serve corporate executives and HR directors worldwide with personalized legal representation.
            </p>
          </div>

          <div className="goals-block">
            <h3 className="goals-h3">Strategic, Data-Driven Guidance</h3>
            <p className="goals-p">
              We create a strategy based on your corporate structure, expansion timeline, and evolving USCIS adjudication policies. By leveraging comprehensive data, we maximize petition approval rates.
            </p>
          </div>

          <div className="goals-block">
            <h3 className="goals-h3">Exclusive Technology Platform</h3>
            <p className="goals-p">
              Our proprietary client portal gives corporate HR managers and executives 24/7 visibility into case status, secure document uploads, and direct communication with their dedicated legal team throughout the L-1 petition journey.
            </p>
          </div>

        </div>
      </section>

      {/* Frequently Asked Questions about L-1 Section */}
      <section className="l1-faq-section">
        <div className="l1-faq-container">
          <h2 className="faq-main-heading">
            Frequently Asked Questions about L-1A &amp; L-1B
          </h2>

          <div className="faq-accordion-list">
            {l1Faqs.map((faq, idx) => (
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

      {/* Learn More about L-1 Visas (Resources Section) */}
      <section className="l1-resources-section">
        <div className="l1-resources-container">
          <div className="resources-header">
            <span className="cursive-tag-gold">Resources</span>
            <h2 className="resources-main-heading">
              Learn More about L-1A &amp; L-1B Visas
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
                    alt="Corporate executive reviewing transfer documents" 
                    className="resource-card-img" 
                  />
                </div>
                <div className="resource-card-body">
                  <h3 className="resource-card-title">
                    L-1 Complete Guide: L-1A Executive vs L-1B Specialized Knowledge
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
                    L-1 Requirements: Establishing U.S. New Offices &amp; Corporate Affiliations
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
                    Transitioning from L-1A to EB-1C Green Card in 2026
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
      <section className="l1-news-section">
        <div className="l1-news-container">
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
                    alt="USCIS L-1 Corporate Audit" 
                    className="featured-banner-img" 
                  />
                  <div className="featured-banner-overlay">
                    <div className="overlay-content">
                      <h4 className="overlay-h4">Will USCIS Approve Your Specialized Knowledge Evidence?</h4>
                      <p className="overlay-p">What the L-1B proprietary knowledge standard actually requires</p>
                    </div>
                  </div>
                </div>
                <h3 className="featured-card-title">
                  The L-1B Specialized Knowledge Standard: What USCIS Is Actually Evaluating
                </h3>
              </Link>
            </div>

            {/* Right Column: 2 Cards Stack + View All */}
            <div className="news-right-col">
              <div className="news-cards-stack">
                <Link to="/news" className="news-stack-card">
                  <h3 className="stack-card-title">
                    L-1 Blanket Petitions in 2026: Streamlining Corporate Transfers for Tech Firms
                  </h3>
                </Link>

                <Link to="/news" className="news-stack-card">
                  <h3 className="stack-card-title">
                    L-1A to EB-1C Green Cards: Bypassing PERM Labor Certification for Executive Leadership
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
