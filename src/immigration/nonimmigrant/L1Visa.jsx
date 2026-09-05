import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import RecognitionSection from '../../components/RecognitionSection';
import TestimonialsSection from '../../components/TestimonialsSection';
import BottomCtaBanner from '../../components/BottomCtaBanner';
import './L1Visa.css';

export default function L1Visa() {
  const [openFaqIndex, setOpenFaqIndex] = useState(null);

  const whatIsRef = useRef(null);
  const requirementsRef = useRef(null);
  const goalsRef = useRef(null);
  const faqRef = useRef(null);

  const [isWhatIsVisible, setIsWhatIsVisible] = useState(false);
  const [isRequirementsVisible, setIsRequirementsVisible] = useState(false);
  const [isGoalsVisible, setIsGoalsVisible] = useState(false);
  const [isFaqVisible, setIsFaqVisible] = useState(false);

  useEffect(() => {
    const observerWhatIs = new IntersectionObserver(([entry]) => setIsWhatIsVisible(entry.isIntersecting), { threshold: 0.1 });
    const observerReq = new IntersectionObserver(([entry]) => setIsRequirementsVisible(entry.isIntersecting), { threshold: 0.1 });
    const observerGoals = new IntersectionObserver(([entry]) => setIsGoalsVisible(entry.isIntersecting), { threshold: 0.1 });
    const observerFaq = new IntersectionObserver(([entry]) => setIsFaqVisible(entry.isIntersecting), { threshold: 0.1 });

    if (whatIsRef.current) observerWhatIs.observe(whatIsRef.current);
    if (requirementsRef.current) observerReq.observe(requirementsRef.current);
    if (goalsRef.current) observerGoals.observe(goalsRef.current);
    if (faqRef.current) observerFaq.observe(faqRef.current);

    return () => {
      if (whatIsRef.current) observerWhatIs.unobserve(whatIsRef.current);
      if (requirementsRef.current) observerReq.unobserve(requirementsRef.current);
      if (goalsRef.current) observerGoals.unobserve(goalsRef.current);
      if (faqRef.current) observerFaq.unobserve(faqRef.current);
    };
  }, []);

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

      {/* What Is the L-1 Visa? Section */}
      <section className={`l1-whatis-section ${isWhatIsVisible ? 'in-view' : ''}`} ref={whatIsRef}>
        <div className="l1-whatis-container">
          <div className="l1-whatis-grid">
            
            {/* Left Column: Narrative & Features (Animates Bottom to Top) */}
            <div className="l1-whatis-content">
              <h2 className="l1-whatis-heading">What Is the L-1 Visa?</h2>
              
              <p className="l1-whatis-p">
                The L-1 intracompany transferee visa allows foreign enterprises to transfer executive, managerial, or specialized knowledge employees to an existing or new U.S. branch, subsidiary, or affiliate operation.
              </p>
              
              <p className="l1-whatis-p">
                Our L-1 legal team provides strategic counsel for corporate expansions, cross-border corporate structure documentation, and individual transferee petitions.
              </p>

              {/* 2x2 Feature Checkmark Grid */}
              <div className="l1-features-grid">
                <div className="l1-feature-item">
                  <span className="feature-check-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </span>
                  <span>No lottery cap</span>
                </div>

                <div className="l1-feature-item">
                  <span className="feature-check-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </span>
                  <span>Spouse automatic work authorization</span>
                </div>

                <div className="l1-feature-item">
                  <span className="feature-check-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </span>
                  <span>New office expansion path</span>
                </div>

                <div className="l1-feature-item">
                  <span className="feature-check-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </span>
                  <span>Direct EB-1C Green Card path</span>
                </div>
              </div>

              {/* CTA Button */}
              <div className="l1-whatis-cta">
                <a href="#contact" className="btn-evaluate-pill btn-evaluate-profile">
                  START MY FREE VISA PROFILE REVIEW
                </a>
              </div>
            </div>

            {/* Right Column: Image (Animates Right to Left) */}
            <div className="l1-whatis-img-col">
              <div className="l1-img-wrapper">
                <img 
                  src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=800&q=80" 
                  alt="Executive managing corporate operations" 
                  className="l1-statue-img" 
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* L-1 Visa Requirements: Do You Qualify? Section */}
      <section className={`l1-requirements-section ${isRequirementsVisible ? 'in-view' : ''}`} ref={requirementsRef}>
        <div className="l1-requirements-container">
          <h2 className="requirements-main-heading">
            L-1 Visa Requirements:<br />Do You Qualify?
          </h2>

          <p className="requirements-intro-p">
            USCIS requires applicants to satisfy specific foreign employment duration, corporate ownership relationships, and role definitions to qualify for an L-1 visa:
          </p>

          <div className="criteria-table">
            {l1Criteria.map((row, idx) => (
              <div className={`criteria-row criteria-row-delay-${idx + 1}`} key={idx}>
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
            For more details on each of these requirements, check out our <a href="#contact" className="l1-inline-link">in-depth look into L-1 eligibility requirements</a>.
          </p>

          <div className="requirements-cta-wrapper">
            <a href="#contact" className="btn-evaluate-pill btn-evaluate-profile">
              SEE IF YOU QUALIFY
            </a>
          </div>
        </div>
      </section>

      {/* Achieve Your Immigration Goals Section */}
      <section className={`l1-goals-section ${isGoalsVisible ? 'in-view' : ''}`} ref={goalsRef}>
        <div className="l1-goals-container">
          
          <h2 className="goals-main-heading">
            Achieve Your Immigration Goals with<br />Experienced L-1 Lawyers
          </h2>

          <div className="goals-block goals-delay-1">
            <h3 className="goals-block-title">Multinational Corporate Transfer Experts</h3>
            <p className="goals-block-p">
              We guide companies of all sizes—from tech startups opening their first U.S. office to established conglomerates—through seamless intracompany transfers.
            </p>
          </div>

          <div className="goals-block goals-delay-2">
            <h3 className="goals-block-title">Global Reach, Local Support</h3>
            <p className="goals-block-p">
              With over 450 team members across the U.S., Latin America, and around the globe, we provide personalized guidance tailored to international business operations.
            </p>
          </div>

          <div className="goals-block goals-delay-3">
            <h3 className="goals-block-title">Comprehensive New Office Structuring</h3>
            <p className="goals-block-p">
              We assist new office petitioners with business plan evaluation, commercial lease validation, organizational charting, and initial 1-year approval strategies.
            </p>
          </div>

          <div className="goals-block goals-delay-4">
            <h3 className="goals-block-title">Exclusive Technology Platform</h3>
            <p className="goals-block-p">
              Our proprietary client portal gives you 24/7 visibility into case progress, document transfer, and direct communication with your dedicated legal team.
            </p>
          </div>

        </div>
      </section>

      {/* Frequently Asked Questions about L-1 Section */}
      <section className={`l1-faq-section ${isFaqVisible ? 'in-view' : ''}`} ref={faqRef}>
        <div className="l1-faq-container">
          <h2 className="l1-faq-heading">
            Frequently Asked Questions about L-1 Visas
          </h2>

          <div className="l1-faq-accordion" onMouseLeave={() => setOpenFaqIndex(null)}>
            {l1Faqs.map((faq, idx) => (
              <div 
                key={idx} 
                className={`faq-item faq-card-delay-${(idx % 4) + 1} ${openFaqIndex === idx ? 'is-open' : ''}`}
                onMouseEnter={() => setOpenFaqIndex(idx)}
              >
                <button 
                  className="faq-question-btn"
                  onClick={() => toggleFaq(idx)}
                  aria-expanded={openFaqIndex === idx}
                >
                  <span className="question-text">{faq.question}</span>
                  <div className="faq-icon-wrapper">
                    <svg className="faq-chevron-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="6 9 12 15 18 9"></polyline>
                    </svg>
                  </div>
                </button>

                <div className="faq-answer-wrapper">
                  <div className="faq-answer-content">
                    <p className="answer-text">{faq.answer}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <p className="faq-footer-note">
            Have additional questions about your L-1 visa options? <a href="#contact" className="l1-inline-link">Schedule a consultation with our attorneys</a>.
          </p>
        </div>
      </section>

      {/* Testimonials Section */}
      <TestimonialsSection />

      {/* Bottom CTA Banner */}
      <BottomCtaBanner />

    </div>
  );
}
