import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import RecognitionSection from '../../components/RecognitionSection';
import TestimonialsSection from '../../components/TestimonialsSection';
import BottomCtaBanner from '../../components/BottomCtaBanner';
import './Eb5Visa.css';

export default function Eb5Visa() {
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
      <section className={`eb5-whatis-section ${isWhatIsVisible ? 'in-view' : ''}`} ref={whatIsRef}>
        <div className="eb5-whatis-container">
          <div className="eb5-whatis-grid">
            
            {/* Left Column: Narrative & Features (Animates Bottom to Top) */}
            <div className="eb5-whatis-content">
              <h2 className="eb5-whatis-heading">What Is the EB-5 Visa?</h2>
              
              <p className="eb5-whatis-p">
                The EB-5 Immigrant Investor Program allows high-net-worth investors and their eligible family members to obtain permanent residence in the United States by investing in a commercial enterprise that creates or preserves at least 10 full-time jobs for qualifying U.S. workers.
              </p>
              
              <p className="eb5-whatis-p">
                Our experienced EB-5 attorneys provide comprehensive legal support—from source of funds analysis and project review to I-526E and I-829 filing—ensuring compliance with all USCIS and Reform and Integrity Act (RIA) guidelines.
              </p>

              {/* 2x2 Feature Checkmark Grid */}
              <div className="eb5-features-grid">
                <div className="eb5-feature-item">
                  <span className="feature-check-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </span>
                  <span>Permanent residency</span>
                </div>

                <div className="eb5-feature-item">
                  <span className="feature-check-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </span>
                  <span>Covers spouse &amp; unmarried children</span>
                </div>

                <div className="eb5-feature-item">
                  <span className="feature-check-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </span>
                  <span>Concurrent filing available</span>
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

            {/* Right Column: Image (Animates Right to Left) */}
            <div className="eb5-whatis-img-col">
              <div className="eb5-img-wrapper">
                <img 
                  src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80" 
                  alt="Modern corporate architecture" 
                  className="eb5-statue-img" 
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* EB-5 Visa Requirements: Do You Qualify? Section */}
      <section className={`eb5-requirements-section ${isRequirementsVisible ? 'in-view' : ''}`} ref={requirementsRef}>
        <div className="eb5-requirements-container">
          <h2 className="requirements-main-heading">
            EB-5 Visa Requirements:<br />Do You Qualify?
          </h2>

          <p className="requirements-intro-p">
            To qualify for the EB-5 immigrant investor program, investors must meet statutory capital thresholds, demonstrate lawful source of funds, and establish 10 full-time jobs. Most investors qualify under the key requirements listed below:
          </p>

          <div className="criteria-table">
            {eb5Criteria.map((row, idx) => (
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
            For more details on each of these requirements, check out our <a href="#contact" className="eb5-inline-link">in-depth look into EB-5 eligibility guidelines</a>.
          </p>

          <div className="requirements-cta-wrapper">
            <a href="#contact" className="btn-evaluate-pill btn-evaluate-profile">
              SEE IF YOU QUALIFY
            </a>
          </div>
        </div>
      </section>

      {/* Achieve Your Immigration Goals Section */}
      <section className={`eb5-goals-section ${isGoalsVisible ? 'in-view' : ''}`} ref={goalsRef}>
        <div className="eb5-goals-container">
          
          <h2 className="goals-main-heading">
            Achieve Your Immigration Goals with<br />Experienced EB-5 Lawyers
          </h2>

          <div className="goals-block goals-delay-1">
            <h3 className="goals-block-title">Source of Funds Legal Experts</h3>
            <p className="goals-block-p">
              Source of funds documentation is the primary cause of EB-5 RFEs and denials. Our legal team meticulously maps and proves the lawful origin of every dollar invested.
            </p>
          </div>

          <div className="goals-block goals-delay-2">
            <h3 className="goals-block-title">Global Reach, Local Support</h3>
            <p className="goals-block-p">
              With over 450 team members across the U.S., Latin America, and around the globe, we serve investor families worldwide with personalized guidance that feels close to home.
            </p>
          </div>

          <div className="goals-block goals-delay-3">
            <h3 className="goals-block-title">Strategic Project Review</h3>
            <p className="goals-block-p">
              We review Regional Center business plans, Form I-956F approvals, and job creation models to ensure your chosen project aligns with USCIS requirements.
            </p>
          </div>

          <div className="goals-block goals-delay-4">
            <h3 className="goals-block-title">Exclusive Technology Platform</h3>
            <p className="goals-block-p">
              Our proprietary client portal gives you 24/7 visibility into your petition progress, secure document transfer, and direct communication with your legal team.
            </p>
          </div>

        </div>
      </section>

      {/* Frequently Asked Questions about EB-5 Section */}
      <section className={`eb5-faq-section ${isFaqVisible ? 'in-view' : ''}`} ref={faqRef}>
        <div className="eb5-faq-container">
          <h2 className="eb5-faq-heading">
            Frequently Asked Questions about EB-5
          </h2>

          <div className="eb5-faq-accordion" onMouseLeave={() => setOpenFaqIndex(null)}>
            {eb5Faqs.map((faq, idx) => (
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
            Have additional questions about your EB-5 investment options? <a href="#contact" className="eb5-inline-link">Schedule a consultation with our attorneys</a>.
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
