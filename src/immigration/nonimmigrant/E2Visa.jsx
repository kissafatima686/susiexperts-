import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import RecognitionSection from '../../components/RecognitionSection';
import TestimonialsSection from '../../components/TestimonialsSection';
import BottomCtaBanner from '../../components/BottomCtaBanner';
import './E2Visa.css';

export default function E2Visa() {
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
      {/* Practice Hero Banner with 2-Column Grid */}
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
      <section className={`e2-whatis-section ${isWhatIsVisible ? 'in-view' : ''}`} ref={whatIsRef}>
        <div className="e2-whatis-container">
          <div className="e2-whatis-grid">
            
            {/* Left Column: Narrative & Features (Animates Bottom to Top) */}
            <div className="e2-whatis-content">
              <h2 className="e2-whatis-heading">What Is the E-2 Visa?</h2>
              
              <p className="e2-whatis-p">
                The E-2 Treaty Investor Visa is a non-immigrant visa designed for foreign investors from treaty countries who wish to direct and develop a real, active U.S. commercial enterprise.
              </p>
              
              <p className="e2-whatis-p">
                Our experienced E-2 visa attorneys help entrepreneurs, franchise buyers, and investors structure compliant business entities, verify lawful source of funds, and secure approvals through USCIS or U.S. Consulates.
              </p>

              {/* 2x2 Feature Checkmark Grid */}
              <div className="e2-features-grid">
                <div className="e2-feature-item">
                  <span className="feature-check-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </span>
                  <span>No minimum capital requirement</span>
                </div>

                <div className="e2-feature-item">
                  <span className="feature-check-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </span>
                  <span>Spouse automatic work permit</span>
                </div>

                <div className="e2-feature-item">
                  <span className="feature-check-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </span>
                  <span>Indefinite renewal potential</span>
                </div>

                <div className="e2-feature-item">
                  <span className="feature-check-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </span>
                  <span>Franchise &amp; startup eligible</span>
                </div>
              </div>

              {/* CTA Button */}
              <div className="e2-whatis-cta">
                <a href="#contact" className="btn-evaluate-pill btn-evaluate-profile">
                  START MY FREE VISA PROFILE REVIEW
                </a>
              </div>
            </div>

            {/* Right Column: Image (Animates Right to Left) */}
            <div className="e2-whatis-img-col">
              <div className="e2-img-wrapper">
                <img 
                  src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=800&q=80" 
                  alt="Business meeting with entrepreneurs" 
                  className="e2-statue-img" 
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* E-2 Visa Requirements: Do You Qualify? Section */}
      <section className={`e2-requirements-section ${isRequirementsVisible ? 'in-view' : ''}`} ref={requirementsRef}>
        <div className="e2-requirements-container">
          <h2 className="requirements-main-heading">
            E-2 Visa Requirements:<br />Do You Qualify?
          </h2>

          <p className="requirements-intro-p">
            USCIS and U.S. Embassies assess E-2 visa petitions based on treaty nationality, investment proportionality, and non-marginality. Key requirements include:
          </p>

          <div className="criteria-table">
            {e2Criteria.map((row, idx) => (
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
            For more details on each of these requirements, check out our <a href="#contact" className="e2-inline-link">in-depth look into E-2 eligibility guidelines</a>.
          </p>

          <div className="requirements-cta-wrapper">
            <a href="#contact" className="btn-evaluate-pill btn-evaluate-profile">
              SEE IF YOU QUALIFY
            </a>
          </div>
        </div>
      </section>

      {/* Achieve Your Immigration Goals Section */}
      <section className={`e2-goals-section ${isGoalsVisible ? 'in-view' : ''}`} ref={goalsRef}>
        <div className="e2-goals-container">
          
          <h2 className="goals-main-heading">
            Achieve Your Immigration Goals with<br />Experienced E-2 Lawyers
          </h2>

          <div className="goals-block goals-delay-1">
            <h3 className="goals-block-title">Investor &amp; Business Strategy Experts</h3>
            <p className="goals-block-p">
              We specialize in preparing E-2 compliant business plans, capital commitment escrow agreements, and source of funds documentation.
            </p>
          </div>

          <div className="goals-block goals-delay-2">
            <h3 className="goals-block-title">Global Reach, Local Support</h3>
            <p className="goals-block-p">
              With over 450 team members across the U.S., Latin America, and around the globe, we provide personalized guidance tailored to international business operations.
            </p>
          </div>

          <div className="goals-block goals-delay-3">
            <h3 className="goals-block-title">Consular E-Visa Department Structuring</h3>
            <p className="goals-block-p">
              We guide business owners through embassy-specific E-2 submission requirements worldwide, maximizing approval probability.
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

      {/* Frequently Asked Questions about E-2 Section */}
      <section className={`e2-faq-section ${isFaqVisible ? 'in-view' : ''}`} ref={faqRef}>
        <div className="e2-faq-container">
          <h2 className="e2-faq-heading">
            Frequently Asked Questions about E-2 Visas
          </h2>

          <div className="e2-faq-accordion" onMouseLeave={() => setOpenFaqIndex(null)}>
            {e2Faqs.map((faq, idx) => (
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
            Have additional questions about your E-2 visa options? <a href="#contact" className="e2-inline-link">Schedule a consultation with our attorneys</a>.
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
