import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import RecognitionSection from '../../components/RecognitionSection';
import TestimonialsSection from '../../components/TestimonialsSection';
import BottomCtaBanner from '../../components/BottomCtaBanner';
import './E1Visa.css';

export default function E1Visa() {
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
      {/* Practice Hero Banner */}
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
      <section className={`e1-whatis-section ${isWhatIsVisible ? 'in-view' : ''}`} ref={whatIsRef}>
        <div className="e1-whatis-container">
          <div className="e1-whatis-grid">
            
            {/* Left Column: Narrative & Features (Animates Bottom to Top) */}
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
                  <span>Spouse automatic work authorization</span>
                </div>

                <div className="e1-feature-item">
                  <span className="feature-check-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </span>
                  <span>Indefinite renewal potential</span>
                </div>

                <div className="e1-feature-item">
                  <span className="feature-check-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </span>
                  <span>Covers essential employees</span>
                </div>
              </div>

              {/* CTA Button */}
              <div className="e1-whatis-cta">
                <a href="#contact" className="btn-evaluate-pill btn-evaluate-profile">
                  START MY FREE VISA PROFILE REVIEW
                </a>
              </div>
            </div>

            {/* Right Column: Image (Animates Right to Left) */}
            <div className="e1-whatis-img-col">
              <div className="e1-img-wrapper">
                <img 
                  src="https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=800&q=80" 
                  alt="Global cargo and international trade" 
                  className="e1-statue-img" 
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* E-1 Visa Requirements: Do You Qualify? Section */}
      <section className={`e1-requirements-section ${isRequirementsVisible ? 'in-view' : ''}`} ref={requirementsRef}>
        <div className="e1-requirements-container">
          <h2 className="requirements-main-heading">
            E-1 Visa Requirements:<br />Do You Qualify?
          </h2>

          <p className="requirements-intro-p">
            USCIS and the U.S. Department of State assess E-1 visa petitions based on treaty nationality, trade volume, and employee roles. Key requirements include:
          </p>

          <div className="criteria-table">
            {e1Criteria.map((row, idx) => (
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
            For more details on each of these requirements, check out our <a href="#contact" className="e1-inline-link">in-depth look into E-1 eligibility guidelines</a>.
          </p>

          <div className="requirements-cta-wrapper">
            <a href="#contact" className="btn-evaluate-pill btn-evaluate-profile">
              SEE IF YOU QUALIFY
            </a>
          </div>
        </div>
      </section>

      {/* Achieve Your Immigration Goals Section */}
      <section className={`e1-goals-section ${isGoalsVisible ? 'in-view' : ''}`} ref={goalsRef}>
        <div className="e1-goals-container">
          
          <h2 className="goals-main-heading">
            Achieve Your Immigration Goals with<br />Experienced E-1 Lawyers
          </h2>

          <div className="goals-block goals-delay-1">
            <h3 className="goals-block-title">International Trade Petition Experts</h3>
            <p className="goals-block-p">
              We specialize in documenting complex cross-border trade transactions, goods shipping logs, technical service contracts, and technology transfer agreements.
            </p>
          </div>

          <div className="goals-block goals-delay-2">
            <h3 className="goals-block-title">Global Reach, Local Support</h3>
            <p className="goals-block-p">
              With over 450 team members across the U.S., Latin America, and around the globe, we provide personalized guidance tailored to international business operations.
            </p>
          </div>

          <div className="goals-block goals-delay-3">
            <h3 className="goals-block-title">Consular E-Visa Company Registration</h3>
            <p className="goals-block-p">
              We help companies establish formal E-visa company registration files at U.S. Embassies worldwide, simplifying future visa renewals and employee transfers.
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

      {/* Frequently Asked Questions about E-1 Section */}
      <section className={`e1-faq-section ${isFaqVisible ? 'in-view' : ''}`} ref={faqRef}>
        <div className="e1-faq-container">
          <h2 className="e1-faq-heading">
            Frequently Asked Questions about E-1 Visas
          </h2>

          <div className="e1-faq-accordion" onMouseLeave={() => setOpenFaqIndex(null)}>
            {e1Faqs.map((faq, idx) => (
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
            Have additional questions about your E-1 visa eligibility? <a href="#contact" className="e1-inline-link">Schedule a consultation with our attorneys</a>.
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
