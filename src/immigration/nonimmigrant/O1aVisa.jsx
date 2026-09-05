import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import RecognitionSection from '../../components/RecognitionSection';
import TestimonialsSection from '../../components/TestimonialsSection';
import BottomCtaBanner from '../../components/BottomCtaBanner';
import './O1aVisa.css';

export default function O1aVisa() {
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

  const o1aCriteria = [
    { left: "National or International Awards for Excellence", right: "Authorship of Scholarly Articles & Publications" },
    { left: "Membership in Prestigious Associations", right: "Critical or Essential Role for Distinguished Orgs" },
    { left: "Published Material in Major Media", right: "High Salary or High Remuneration for Services" },
    { left: "Judging the Work of Others in Your Field", right: "Original Contributions of Major Significance" }
  ];

  const o1aFaqs = [
    {
      question: 'What is the O-1A visa?',
      answer: 'The O-1A is a dual-intent non-immigrant visa designated for foreign nationals who possess extraordinary ability in the sciences, education, business, or athletics, demonstrated by sustained national or international acclaim.'
    },
    {
      question: 'Does the O-1A visa require a U.S. employer or agent?',
      answer: 'Yes. Unlike the EB-1A green card, the O-1A requires a U.S. employer, U.S. agent, or foreign employer acting through a U.S. agent to file Form I-129 on your behalf.'
    },
    {
      question: 'How long can I stay in the U.S. on an O-1A visa?',
      answer: 'Initial O-1A visas are granted for up to 3 years based on your event or itinerary schedule, and can be renewed indefinitely in 1-year increments or 3-year extensions for new projects.'
    },
    {
      question: 'What is the difference between O-1A and H-1B visas?',
      answer: 'Unlike the H-1B, the O-1A has no annual quota or lottery cap, no prevailing wage requirement, and allows Premium Processing with a 15-calendar-day USCIS decision time.'
    },
    {
      question: 'Can O-1A visa holders transition to an EB-1A or EB-2 NIW Green Card?',
      answer: 'Yes! Because O-1A evidentiary standards closely overlap with EB-1A and EB-2 NIW criteria, O-1A visa holders frequently transition seamlessly to permanent residency (Green Cards).'
    },
    {
      question: 'What is a peer advisory opinion for an O-1A visa?',
      answer: 'USCIS requires an advisory opinion letter from a relevant peer group, labor organization, or management association confirming your extraordinary ability in the field.'
    },
    {
      question: 'How to choose an O-1A immigration lawyer?',
      answer: 'Look for an immigration law firm with a high approval rating in O-1A petitions across tech, startup founders, STEM researchers, and business executives, capable of structuring bulletproof itineraries and agent filings.'
    }
  ];

  return (
    <div className="o1a-visa-page">
      {/* Practice Hero Banner with 2-Column Grid */}
      <section className="practice-hero-banner">
        <div className="practice-hero-container">
          <div className="practice-hero-grid">
            
            {/* Left Column: Text & Checkmarks */}
            <div className="practice-hero-content">
              <h1 className="practice-hero-title">
                O-1A Visa Lawyers for<br />Extraordinary Ability
              </h1>
              <p className="practice-hero-description">
                The O-1A visa is a premium non-immigrant visa for individuals possessing extraordinary ability in science, business, education, or athletics. It allows top international talent to work in the U.S. without annual caps or lottery restrictions.
              </p>

              <ul className="hero-bullet-list">
                <li className="hero-bullet-item">
                  <span className="green-check-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </span>
                  <span>No annual visa caps or H-1B lottery</span>
                </li>
                <li className="hero-bullet-item">
                  <span className="green-check-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </span>
                  <span>Over 20 years representing global top talent</span>
                </li>
                <li className="hero-bullet-item">
                  <span className="green-check-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </span>
                  <span>Thousands of O-1 petitions successfully approved</span>
                </li>
              </ul>
            </div>

            {/* Right Column: Questionnaire Card */}
            <div className="practice-hero-card-col">
              <div className="questionnaire-card">
                <h3 className="questionnaire-card-title">
                  See if you qualify for O-1A—<br />complete our questionnaire.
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

      {/* What Is the O-1A Visa? Section */}
      <section className={`o1a-whatis-section ${isWhatIsVisible ? 'in-view' : ''}`} ref={whatIsRef}>
        <div className="o1a-whatis-container">
          <div className="o1a-whatis-grid">
            
            {/* Left Column: Narrative & Features (Animates Bottom to Top) */}
            <div className="o1a-whatis-content">
              <h2 className="o1a-whatis-heading">What Is the O-1A Visa?</h2>
              
              <p className="o1a-whatis-p">
                The O-1A non-immigrant visa is designed for individuals who possess extraordinary ability in the sciences, education, business, or athletics. Applicants must demonstrate that they belong to the small percentage who have risen to the very top of their field of endeavor.
              </p>
              
              <p className="o1a-whatis-p">
                Our O-1A legal team works closely with founders, executives, researchers, and technical experts to build robust evidentiary petitions that surpass USCIS scrutinies and secure fast approvals.
              </p>

              {/* 2x2 Feature Checkmark Grid */}
              <div className="o1a-features-grid">
                <div className="o1a-feature-item">
                  <span className="feature-check-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </span>
                  <span>No annual quota or lottery cap</span>
                </div>

                <div className="o1a-feature-item">
                  <span className="feature-check-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </span>
                  <span>15-day Premium Processing</span>
                </div>

                <div className="o1a-feature-item">
                  <span className="feature-check-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </span>
                  <span>Indefinite renewal potential</span>
                </div>

                <div className="o1a-feature-item">
                  <span className="feature-check-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </span>
                  <span>Direct stepping stone to EB-1A</span>
                </div>
              </div>

              {/* CTA Button */}
              <div className="o1a-whatis-cta">
                <a href="#contact" className="btn-evaluate-pill btn-evaluate-profile">
                  START MY FREE VISA PROFILE REVIEW
                </a>
              </div>
            </div>

            {/* Right Column: Image (Animates Right to Left) */}
            <div className="o1a-whatis-img-col">
              <div className="o1a-img-wrapper">
                <img 
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80" 
                  alt="Extraordinary talent team collaborating" 
                  className="o1a-statue-img" 
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* O-1A Visa Requirements: Do You Qualify? Section */}
      <section className={`o1a-requirements-section ${isRequirementsVisible ? 'in-view' : ''}`} ref={requirementsRef}>
        <div className="o1a-requirements-container">
          <h2 className="requirements-main-heading">
            O-1A Visa Requirements:<br />Do You Qualify?
          </h2>

          <p className="requirements-intro-p">
            USCIS requires applicants to satisfy at least <strong>three of the 8 regulatory criteria</strong> (or provide evidence of a major internationally recognized award like a Nobel Prize) to prove extraordinary ability. Key criteria include:
          </p>

          <div className="criteria-table">
            {o1aCriteria.map((row, idx) => (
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
            For more details on each of these criteria, check out our <a href="#contact" className="o1a-inline-link">in-depth look into O-1A eligibility criteria</a>.
          </p>

          <div className="requirements-cta-wrapper">
            <a href="#contact" className="btn-evaluate-pill btn-evaluate-profile">
              SEE IF YOU QUALIFY
            </a>
          </div>
        </div>
      </section>

      {/* Achieve Your Immigration Goals Section */}
      <section className={`o1a-goals-section ${isGoalsVisible ? 'in-view' : ''}`} ref={goalsRef}>
        <div className="o1a-goals-container">
          
          <h2 className="goals-main-heading">
            Achieve Your Immigration Goals with<br />Experienced O-1A Lawyers
          </h2>

          <div className="goals-block goals-delay-1">
            <h3 className="goals-block-title">Extraordinary Ability Petition Specialists</h3>
            <p className="goals-block-p">
              We specialize in O-1A petitions for tech founders, researchers, and corporate executives. Our team crafts customized petitions showcasing your sustained national or international acclaim.
            </p>
          </div>

          <div className="goals-block goals-delay-2">
            <h3 className="goals-block-title">Global Reach, Local Support</h3>
            <p className="goals-block-p">
              With over 450 team members across the U.S., Latin America, and around the globe, we provide personalized guidance tailored to international professionals.
            </p>
          </div>

          <div className="goals-block goals-delay-3">
            <h3 className="goals-block-title">Strategic Agent &amp; Itinerary Structuring</h3>
            <p className="goals-block-p">
              We help structure U.S. agent sponsorships and multi-project itineraries so you can work flexibly for multiple clients, portfolio companies, or employers.
            </p>
          </div>

          <div className="goals-block goals-delay-4">
            <h3 className="goals-block-title">Exclusive Technology Platform</h3>
            <p className="goals-block-p">
              Our proprietary client portal gives you 24/7 visibility into your case status, secure document uploads, and direct communication with your dedicated legal team.
            </p>
          </div>

        </div>
      </section>

      {/* Frequently Asked Questions about O-1A Section */}
      <section className={`o1a-faq-section ${isFaqVisible ? 'in-view' : ''}`} ref={faqRef}>
        <div className="o1a-faq-container">
          <h2 className="o1a-faq-heading">
            Frequently Asked Questions about O-1A
          </h2>

          <div className="o1a-faq-accordion" onMouseLeave={() => setOpenFaqIndex(null)}>
            {o1aFaqs.map((faq, idx) => (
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
            Have additional questions about your O-1A eligibility? <a href="#contact" className="o1a-inline-link">Schedule a consultation with our attorneys</a>.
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
