import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import RecognitionSection from '../../components/RecognitionSection';
import TestimonialsSection from '../../components/TestimonialsSection';
import BottomCtaBanner from '../../components/BottomCtaBanner';
import './Eb5Visa.css';

export default function Eb5Visa() {
  const [openFaqIndex, setOpenFaqIndex] = useState(null);

  const toggleFaq = (index) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  const eb5Criteria = [
    { left: "Minimum Investment ($800K TEA / $1.05M Standard)", right: "Creation of 10+ Full-Time U.S. Jobs" },
    { left: "Lawful Source & Path of Investment Capital", right: "Regional Center or Direct Enterprise Project" },
    { left: "Active Capital at Risk Commitment", right: "Green Cards for Spouse & Unmarried Children under 21" }
  ];

  const eb5Faqs = [
    {
      question: 'What is the EB-5 Immigrant Investor Program?',
      answer: 'The EB-5 program is a U.S. government initiative that grants green cards to foreign investors and their immediate families who invest qualifying capital ($800,000 in TEAs or $1,050,000 in standard areas) in a commercial enterprise that creates at least 10 full-time jobs for U.S. workers.'
    },
    {
      question: 'What is the difference between Regional Center and Direct EB-5 investments?',
      answer: 'Regional Center investments allow counting direct, indirect, and induced job creation with passive investor involvement. Direct EB-5 investments require active management and direct W-2 job creation within the commercial enterprise.'
    },
    {
      question: 'What qualifies as a Targeted Employment Area (TEA)?',
      answer: 'A TEA is either a rural area or an area experiencing high unemployment (at least 150% of the national average). Investing in a TEA lowers the required minimum investment threshold from $1,050,000 to $800,000.'
    },
    {
      question: 'How must the source of funds be proven for EB-5?',
      answer: 'USCIS requires clear, documentary proof tracing capital back to lawful origins, such as employment income, business dividends, real estate sales, stock liquidations, gifts, or loans secured by personal assets.'
    },
    {
      question: 'What is the timeline and process for an EB-5 green card?',
      answer: 'The process involves filing Form I-526E, obtaining a 2-year conditional green card upon approval (or concurrent filing I-485 if in the U.S.), and filing Form I-829 after 2 years to remove conditions and receive permanent 10-year green cards.'
    },
    {
      question: 'Are family members included in the EB-5 visa application?',
      answer: 'Yes! A single EB-5 investment covers the principal investor, their spouse, and all unmarried children under 21 years of age at the time of petition filing.'
    },
    {
      question: 'How to choose an EB-5 immigration lawyer?',
      answer: 'Choose an immigration law firm with extensive experience performing rigorous source of funds analysis, reviewing Regional Center project offerings, and guiding investors through I-526E and I-829 approvals.'
    }
  ];

  return (
    <div className="eb5-visa-page">
      {/* Practice Hero Banner with 2-Column Grid */}
      <section className="practice-hero-banner">
        <div className="practice-hero-container">
          <div className="practice-hero-grid">
            
            {/* Left Column: Text & Checkmarks */}
            <div className="practice-hero-content">
              <h1 className="practice-hero-title">
                EB-5 Visa Lawyers for<br />Immigrant Investors
              </h1>
              <p className="practice-hero-description">
                The EB-5 Immigrant Investor Program allows high-net-worth foreign investors and their families to obtain U.S. Green Cards by making a qualifying capital investment in job-creating American projects.
              </p>

              <ul className="hero-bullet-list">
                <li className="hero-bullet-item">
                  <span className="green-check-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </span>
                  <span>Green cards for investor, spouse, &amp; kids under 21</span>
                </li>
                <li className="hero-bullet-item">
                  <span className="green-check-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </span>
                  <span>Over 20 years guiding global investor families</span>
                </li>
                <li className="hero-bullet-item">
                  <span className="green-check-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </span>
                  <span>Thousands of EB-5 petitions successfully approved</span>
                </li>
              </ul>
            </div>

            {/* Right Column: Questionnaire Card */}
            <div className="practice-hero-card-col">
              <div className="questionnaire-card">
                <h3 className="questionnaire-card-title">
                  See if you qualify for EB-5—<br />complete our questionnaire.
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

      {/* What Is the EB-5 Visa? Section */}
      <section className="eb5-whatis-section">
        <div className="eb5-whatis-container">
          <div className="eb5-whatis-grid">
            
            {/* Left Column: Narrative & Features */}
            <div className="eb5-whatis-content">
              <h2 className="eb5-whatis-heading">What Is the EB-5 Visa?</h2>
              
              <p className="eb5-whatis-p">
                The Employment-Based Fifth Preference (EB-5) Immigrant Investor Program was created by Congress to stimulate the U.S. economy through job creation and capital investment by foreign investors. By investing $800,000 in a Targeted Employment Area (TEA) or $1,050,000 in a standard project, investors can secure permanent residency for themselves and their immediate family.
              </p>
              
              <p className="eb5-whatis-p">
                Our experienced EB-5 immigration attorneys provide comprehensive representation, performing meticulously detailed source of funds tracing and guiding clients safely through the Form I-526E and Form I-829 adjudication processes.
              </p>

              {/* 2x2 Feature Checkmark Grid */}
              <div className="eb5-features-grid">
                <div className="eb5-feature-item">
                  <span className="feature-check-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </span>
                  <span>Permanent residency (Green Card)</span>
                </div>

                <div className="eb5-feature-item">
                  <span className="feature-check-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </span>
                  <span>Concurrent filing available in U.S.</span>
                </div>

                <div className="eb5-feature-item">
                  <span className="feature-check-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </span>
                  <span>Freedom to live &amp; work anywhere</span>
                </div>

                <div className="eb5-feature-item">
                  <span className="feature-check-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </span>
                  <span>A path to U.S. citizenship</span>
                </div>
              </div>

              {/* CTA Button */}
              <div className="eb5-whatis-cta">
                <a href="#contact" className="btn-evaluate-pill btn-evaluate-profile">
                  START MY FREE VISA PROFILE REVIEW
                </a>
              </div>
            </div>

            {/* Right Column: Image */}
            <div className="eb5-whatis-img-col">
              <div className="eb5-img-wrapper">
                <img 
                  src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80" 
                  alt="Modern commercial real estate investment project" 
                  className="eb5-statue-img" 
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* EB-5 Visa Requirements: Do You Qualify? Section */}
      <section className="eb5-requirements-section">
        <div className="eb5-requirements-container">
          <h2 className="requirements-main-heading">
            EB-5 Visa Requirements:<br />Do You Qualify?
          </h2>

          <p className="requirements-intro-p">
            USCIS evaluates EB-5 petitions based on investment threshold, lawful source of funds, and mandatory job creation. Petitioners must meet the key regulatory criteria listed below:
          </p>

          <div className="criteria-table">
            {eb5Criteria.map((row, idx) => (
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
            For more details on each of these criteria, check out our <a href="#contact" className="eb5-inline-link">in-depth look into EB-5 eligibility criteria</a>.
          </p>

          <div className="requirements-cta-wrapper">
            <a href="#contact" className="btn-evaluate-pill btn-evaluate-profile">
              SEE IF YOU QUALIFY
            </a>
          </div>
        </div>
      </section>

      {/* Achieve Your Immigration Goals Section */}
      <section className="eb5-goals-section">
        <div className="eb5-goals-container">
          
          <h2 className="goals-main-heading">
            Achieve Your Immigration Goals with<br />Experienced EB-5 Lawyers
          </h2>

          <div className="goals-block">
            <h3 className="goals-h3">Immigrant Investor Petition Experts</h3>
            <p className="goals-p">
              We specialize in green card petitions for high-net-worth investors and foreign business owners. Our legal team provides meticulous source-of-funds tracing and expert guidance throughout the EB-5 investment journey.
            </p>
          </div>

          <div className="goals-block">
            <h3 className="goals-h3">Global Reach, Local Support</h3>
            <p className="goals-p">
              With over 450 team members across the U.S., Latin America, and around the globe, we serve investor families worldwide with personalized guidance that feels close to home—wherever you are.
            </p>
          </div>

          <div className="goals-block">
            <h3 className="goals-h3">Strategic, Data-Driven Guidance</h3>
            <p className="goals-p">
              We create a strategy based on your financial portfolio, source of capital, and current USCIS Reform and Integrity Act policies. By leveraging comprehensive data, we ensure full compliance with all EB-5 regulations.
            </p>
          </div>

          <div className="goals-block">
            <h3 className="goals-h3">Exclusive Technology Platform</h3>
            <p className="goals-p">
              Our proprietary client portal gives you 24/7 visibility into your case status, secure financial document uploads, and direct communication with your dedicated legal team throughout your EB-5 petition journey.
            </p>
          </div>

        </div>
      </section>

      {/* Frequently Asked Questions about EB-5 Section */}
      <section className="eb5-faq-section">
        <div className="eb5-faq-container">
          <h2 className="faq-main-heading">
            Frequently Asked Questions about EB-5
          </h2>

          <div className="faq-accordion-list">
            {eb5Faqs.map((faq, idx) => (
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

      {/* Learn More about the EB-5 Visa (Resources Section) */}
      <section className="eb5-resources-section">
        <div className="eb5-resources-container">
          <div className="resources-header">
            <span className="cursive-tag-gold">Resources</span>
            <h2 className="resources-main-heading">
              Learn More about the EB-5 Visa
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
                    alt="Investor reviewing financial project" 
                    className="resource-card-img" 
                  />
                </div>
                <div className="resource-card-body">
                  <h3 className="resource-card-title">
                    EB-5 Complete Guide: Investment Thresholds, Source of Funds, &amp; Process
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
                    EB-5 Requirements: In-Depth Look At Regional Center vs Direct Investments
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
                    What to Expect in EB-5 Processing Times &amp; Reform Integrity Act in 2026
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
      <section className="eb5-news-section">
        <div className="eb5-news-container">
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
                    alt="USCIS EB-5 Source of Funds Audit" 
                    className="featured-banner-img" 
                  />
                  <div className="featured-banner-overlay">
                    <div className="overlay-content">
                      <h4 className="overlay-h4">Will USCIS Accept Your Capital Source of Funds?</h4>
                      <p className="overlay-p">What the lawful source of funds requirement actually entails for EB-5</p>
                    </div>
                  </div>
                </div>
                <h3 className="featured-card-title">
                  The EB-5 Source of Funds Standard: What USCIS Is Actually Evaluating
                </h3>
              </Link>
            </div>

            {/* Right Column: 2 Cards Stack + View All */}
            <div className="news-right-col">
              <div className="news-cards-stack">
                <Link to="/news" className="news-stack-card">
                  <h3 className="stack-card-title">
                    EB-5 Reform and Integrity Act in 2026: Reserved Visas and Concurrent Filing Benefits
                  </h3>
                </Link>

                <Link to="/news" className="news-stack-card">
                  <h3 className="stack-card-title">
                    EB-5 Job Creation Rules: How USCIS Counts Direct vs Indirect Economic Jobs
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
