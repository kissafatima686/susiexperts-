import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import RecognitionSection from '../../components/RecognitionSection';
import TestimonialsSection from '../../components/TestimonialsSection';
import BottomCtaBanner from '../../components/BottomCtaBanner';
import './Eb1bVisa.css';

export default function Eb1bVisa() {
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

  const eb1bCriteria = [
    { left: "Major International Awards & Honors", right: "Scholarly Journal Articles & Books" },
    { left: "Membership in Academic Associations", right: "Original Scientific Research Contributions" },
    { left: "Published Material in Professional Publications", right: "Participation as a Judge of Others' Work" }
  ];

  const eb1bFaqs = [
    {
      question: 'How does USCIS define an "outstanding professor or researcher" for EB-1B?',
      answer: 'USCIS requires international recognition as outstanding in a specific academic field, supported by documented achievements such as major awards, peer-reviewed publications, or significant research contributions.'
    },
    {
      question: 'Does the EB-1B visa require a job offer?',
      answer: 'Yes. Unlike the EB-1A, an EB-1B petition requires a permanent research position or tenure-track teaching offer from a U.S. university or private employer employing at least 3 full-time researchers.'
    },
    {
      question: 'Does EB-1B require a PERM Labor Certification?',
      answer: 'No! EB-1B petitions bypass the lengthy PERM labor certification process, allowing employers to directly sponsor outstanding researchers for green cards.'
    },
    {
      question: 'What is the process of applying for an EB-1B visa?',
      answer: 'The process involves preparing Form I-140 with documentary evidence meeting at least 2 of the 6 criteria, submitting the petition to USCIS (with optional 15-day Premium Processing), and filing for Adjustment of Status (Form I-485) upon approval.'
    },
    {
      question: 'How many years of experience are required for EB-1B?',
      answer: 'USCIS requires at least 3 years of experience in teaching and/or research in the academic field. Experience gained during advanced degree studies can count if the research was recognized as outstanding.'
    },
    {
      question: 'How does EB-1B differ from EB-1A and EB-2 NIW?',
      answer: 'While EB-1A allows self-petitioning, EB-1B requires an employer sponsor but has a lower threshold (2 of 6 criteria vs 3 of 10 for EB-1A) and does not require PERM labor certification.'
    },
    {
      question: 'How to choose an EB-1B immigration lawyer?',
      answer: 'Choose a law firm with extensive experience representing university faculty, institutional researchers, and private R&D corporations with strong track records in I-140 approvals.'
    }
  ];

  return (
    <div className="eb1b-visa-page">
      {/* Practice Hero Banner with 2-Column Grid */}
      <section className="practice-hero-banner">
        <div className="practice-hero-container">
          <div className="practice-hero-grid">
            
            {/* Left Column: Text & Checkmarks */}
            <div className="practice-hero-content">
              <h1 className="practice-hero-title">
                EB-1B Visa Lawyers for<br />Outstanding Professors &amp; Researchers
              </h1>
              <p className="practice-hero-description">
                The EB-1B visa is an employment-based first preference green card category for outstanding professors and researchers with international recognition. It offers an expedited path to U.S. permanent residency without PERM labor certification.
              </p>

              <ul className="hero-bullet-list">
                <li className="hero-bullet-item">
                  <span className="green-check-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </span>
                  <span>No PERM labor certification required</span>
                </li>
                <li className="hero-bullet-item">
                  <span className="green-check-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </span>
                  <span>Over 20 years representing scholars &amp; institutions</span>
                </li>
                <li className="hero-bullet-item">
                  <span className="green-check-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </span>
                  <span>Thousands of academic green cards approved</span>
                </li>
              </ul>
            </div>

            {/* Right Column: Questionnaire Card */}
            <div className="practice-hero-card-col">
              <div className="questionnaire-card">
                <h3 className="questionnaire-card-title">
                  See if you qualify for EB-1B—<br />complete our questionnaire.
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

      {/* What Is the EB-1B Visa? Section */}
      <section className={`eb1b-whatis-section ${isWhatIsVisible ? 'in-view' : ''}`} ref={whatIsRef}>
        <div className="eb1b-whatis-container">
          <div className="eb1b-whatis-grid">
            
            {/* Left Column: Narrative & Features (Animates Bottom to Top) */}
            <div className="eb1b-whatis-content">
              <h2 className="eb1b-whatis-heading">What Is the EB-1B Visa?</h2>
              
              <p className="eb1b-whatis-p">
                The Employment-Based First Preference Outstanding Professors and Researchers (EB-1B) visa is an immigration pathway for academic researchers and university professors who are recognized internationally for outstanding achievements in a specific academic field. Petitioners must have at least 3 years of experience in teaching or research and a tenure-track offer or permanent research position.
              </p>
              
              <p className="eb1b-whatis-p">
                Our experienced EB-1B lawyers guide academic institutions, research organizations, and individual scholars through every step to build a persuasive petition meeting all USCIS criteria.
              </p>

              {/* 2x2 Feature Checkmark Grid */}
              <div className="eb1b-features-grid">
                <div className="eb1b-feature-item">
                  <span className="feature-check-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </span>
                  <span>Permanent residency</span>
                </div>

                <div className="eb1b-feature-item">
                  <span className="feature-check-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </span>
                  <span>Priority processing available</span>
                </div>

                <div className="eb1b-feature-item">
                  <span className="feature-check-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </span>
                  <span>No PERM labor certification</span>
                </div>

                <div className="eb1b-feature-item">
                  <span className="feature-check-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </span>
                  <span>A path to U.S. citizenship</span>
                </div>
              </div>

              {/* CTA Button */}
              <div className="eb1b-whatis-cta">
                <a href="#contact" className="btn-evaluate-pill btn-evaluate-profile">
                  START MY FREE VISA PROFILE REVIEW
                </a>
              </div>
            </div>

            {/* Right Column: Image (Animates Right to Left) */}
            <div className="eb1b-whatis-img-col">
              <div className="eb1b-img-wrapper">
                <img 
                  src="https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=800&q=80" 
                  alt="Researcher working in laboratory" 
                  className="eb1b-statue-img" 
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* EB-1B Visa Requirements: Do You Qualify? Section */}
      <section className={`eb1b-requirements-section ${isRequirementsVisible ? 'in-view' : ''}`} ref={requirementsRef}>
        <div className="eb1b-requirements-container">
          <h2 className="requirements-main-heading">
            EB-1B Visa Requirements:<br />Do You Qualify?
          </h2>

          <p className="requirements-intro-p">
            USCIS assesses EB-1B petitions based on documented evidence of international recognition in an academic field. Petitioners must meet at least <strong>two of the 6 USCIS criteria</strong> and have a qualified offer of employment for a tenure-track or permanent research position. Most petitioners qualify by meeting the key criteria listed below:
          </p>

          <div className="criteria-table">
            {eb1bCriteria.map((row, idx) => (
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
            For more details on each of these criteria, check out our <a href="#contact" className="eb1b-inline-link">in-depth look into EB-1B eligibility criteria</a>.
          </p>

          <div className="requirements-cta-wrapper">
            <a href="#contact" className="btn-evaluate-pill btn-evaluate-profile">
              SEE IF YOU QUALIFY
            </a>
          </div>
        </div>
      </section>

      {/* Achieve Your Immigration Goals Section */}
      <section className={`eb1b-goals-section ${isGoalsVisible ? 'in-view' : ''}`} ref={goalsRef}>
        <div className="eb1b-goals-container">
          
          <h2 className="goals-main-heading">
            Achieve Your Immigration Goals with<br />Experienced EB-1B Lawyers
          </h2>

          <div className="goals-block goals-delay-1">
            <h3 className="goals-block-title">Academic &amp; Research Petition Experts</h3>
            <p className="goals-block-p">
              We specialize in green card petitions for professors and researchers like the EB-1B. Our team provides expert guidance and personalized support to help you navigate the complex immigration process and maximize your chances of success based on your scholarly qualifications.
            </p>
          </div>

          <div className="goals-block goals-delay-2">
            <h3 className="goals-block-title">Global Reach, Local Support</h3>
            <p className="goals-block-p">
              With over 450 team members across the U.S., Latin America, and around the globe, we serve academic professionals worldwide with personalized guidance that feels close to home—wherever you are.
            </p>
          </div>

          <div className="goals-block goals-delay-3">
            <h3 className="goals-block-title">Strategic, Data-Driven Guidance</h3>
            <p className="goals-block-p">
              We create a strategy based on your publication history, citation impact, and evolving USCIS adjudication policies. By leveraging comprehensive USCIS data, we maximize your chances of approval.
            </p>
          </div>

          <div className="goals-block goals-delay-4">
            <h3 className="goals-block-title">Exclusive Technology Platform</h3>
            <p className="goals-block-p">
              Our proprietary client portal gives you 24/7 visibility into your case status, secure document uploads, and direct communication with your dedicated legal team throughout your EB-1B petition journey.
            </p>
          </div>

        </div>
      </section>

      {/* Frequently Asked Questions about EB-1B Section */}
      <section className={`eb1b-faq-section ${isFaqVisible ? 'in-view' : ''}`} ref={faqRef}>
        <div className="eb1b-faq-container">
          <h2 className="eb1b-faq-heading">
            Frequently Asked Questions about EB-1B
          </h2>

          <div className="eb1b-faq-accordion" onMouseLeave={() => setOpenFaqIndex(null)}>
            {eb1bFaqs.map((faq, idx) => (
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
            Have additional questions about your EB-1B eligibility? <a href="#contact" className="eb1b-inline-link">Schedule a consultation with our attorneys</a>.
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
