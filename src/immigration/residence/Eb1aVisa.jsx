import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import RecognitionSection from '../../components/RecognitionSection';
import TestimonialsSection from '../../components/TestimonialsSection';
import BottomCtaBanner from '../../components/BottomCtaBanner';
import './Eb1aVisa.css';

export default function Eb1aVisa() {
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

  const eb1aCriteria = [
    { left: "National or International Awards", right: "Scholarly Publications" },
    { left: "Membership in Prestigious Associations", right: "Artistic Exhibitions" },
    { left: "Published Recognition", right: "Leading or Critical Role" },
    { left: "Judging the Work of Others", right: "High Compensation" },
    { left: "Original Contributions of Major Significance", right: "Commercial Success in the Arts" }
  ];

  const eb1aFaqs = [
    {
      question: 'How does USCIS define "extraordinary ability" for EB-1A?',
      answer: 'USCIS defines extraordinary ability as a level of expertise indicating that you are one of that small percentage who have risen to the very top of the field of endeavor. This is demonstrated by sustained national or international acclaim and achievements that have been recognized in your field through extensive documentation.'
    },
    {
      question: 'What is a "final merits determination"?',
      answer: 'In the final merits determination (Step 2 of the Kazarian framework), USCIS evaluates all the evidence submitted together to decide whether the petitioner has demonstrated extraordinary ability and sustained national or international acclaim as a whole, beyond simply satisfying the initial 3 criteria.'
    },
    {
      question: 'Can I apply for the EB-1A visa without a job offer?',
      answer: 'Yes! The EB-1A visa allows self-petitioning. You do not need a U.S. employer to sponsor you, nor do you need a labor certification (PERM). You only need to demonstrate your intent to continue working in your field of extraordinary ability in the United States.'
    },
    {
      question: 'What is the process of applying for an EB-1A visa?',
      answer: 'The process involves preparing a comprehensive I-140 petition with extensive evidence meeting at least 3 of the 10 USCIS criteria, submitting Form I-140 to USCIS (with optional Premium Processing for a 15-day decision), and upon approval, filing for Adjustment of Status (Form I-485) or undergoing Consular Processing for your immigrant visa.'
    },
    {
      question: 'How does the EB-1A differ from other visa categories?',
      answer: 'Unlike the H-1B or L-1 non-immigrant visas, the EB-1A provides direct permanent residency (a green card). Unlike EB-2 or EB-3, it bypasses the lengthy PERM labor certification process and does not require an employer sponsor, making it one of the fastest direct routes to a U.S. green card.'
    },
    {
      question: 'Do I need a lawyer to apply for the EB-1A visa?',
      answer: 'While self-petitioning is legally permitted, EB-1A petitions are subject to extremely high evidentiary standards and strict USCIS scrutiny. Working with experienced EB-1A immigration lawyers significantly increases your chances of approval by ensuring your evidence is structured strategically according to USCIS precedent.'
    },
    {
      question: 'How to choose an EB-1A immigration lawyer?',
      answer: 'Look for an immigration law firm with a proven track record of EB-1A approvals across diverse fields (STEM, arts, business, athletics), direct experience with USCIS RFE responses and appeals, and a personalized, evidence-mapping approach rather than generic template filings.'
    }
  ];

  return (
    <div className="eb1a-visa-page">
      {/* Hero Section matching exact colombohurdlaw.com practice-hero specifications */}
      <section className="practice-hero-banner">
        <div className="practice-hero-container">
          <div className="practice-hero-grid">
            
            {/* Left Content Column */}
            <div className="practice-hero-content">
              <h1 className="practice-hero-title">
                EB-1A Visa Lawyers: Extraordinary Ability Green Card
              </h1>
              <p className="practice-hero-description">
                The EB-1A Extraordinary Ability visa offers a direct pathway to U.S. permanent residency for top-tier professionals in science, art, education, business, or athletics—without requiring a U.S. employer sponsor or labor certification.
              </p>

              <ul className="hero-bullet-list">
                <li className="hero-bullet-item">
                  <span className="green-check-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </span>
                  <span>Self-petitioning allowed—no job offer or employer sponsor required.</span>
                </li>
                <li className="hero-bullet-item">
                  <span className="green-check-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </span>
                  <span>Bypasses the lengthy PERM labor certification process.</span>
                </li>
                <li className="hero-bullet-item">
                  <span className="green-check-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </span>
                  <span>Premium Processing available for a 15-day USCIS decision.</span>
                </li>
              </ul>
            </div>

            {/* Right Column: White Questionnaire Box */}
            <div className="practice-hero-card-col">
              <div className="questionnaire-card">
                <h3 className="questionnaire-card-title">
                  See if you qualify for EB-1—<br />complete our questionnaire.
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

      {/* What Is the EB-1A Visa? Section matching media_1788284362657.png */}
      <section className={`eb1a-whatis-section ${isWhatIsVisible ? 'in-view' : ''}`} ref={whatIsRef}>
        <div className="eb1a-whatis-container">
          <div className="eb1a-whatis-grid">
            
            {/* Left Column: Narrative & Features (Animates Bottom to Top) */}
            <div className="eb1a-whatis-content">
              <h2 className="eb1a-whatis-heading">What Is the EB-1A Visa?</h2>
              
              <p className="eb1a-whatis-p">
                The Employment-Based First Preference Extraordinary Ability (EB-1A) visa is an immigration pathway for individuals with extraordinary ability in science, art, education, business, or athletics. To qualify, petitioners must show sustained national or international acclaim, provide documented recognition of their achievements, and intend to continue working in their field in the United States. They must also prove that their work will substantially benefit the country.
              </p>
              
              <p className="eb1a-whatis-p">
                Our experienced EB-1A lawyers are here to guide you through every step and help build a strong, evidence-based petition that maximizes your chance of success.
              </p>

              {/* 2x2 Feature Checkmark Grid */}
              <div className="eb1a-features-grid">
                <div className="eb1a-feature-item">
                  <span className="feature-check-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </span>
                  <span>Permanent residency</span>
                </div>

                <div className="eb1a-feature-item">
                  <span className="feature-check-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </span>
                  <span>Allows self-petitioning</span>
                </div>

                <div className="eb1a-feature-item">
                  <span className="feature-check-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </span>
                  <span>No work restrictions</span>
                </div>

                <div className="eb1a-feature-item">
                  <span className="feature-check-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </span>
                  <span>A path to U.S. citizenship</span>
                </div>
              </div>

              {/* CTA Button */}
              <div className="eb1a-whatis-cta">
                <a href="#contact" className="btn-evaluate-pill btn-evaluate-profile">
                  START MY FREE VISA PROFILE REVIEW
                </a>
              </div>
            </div>

            {/* Right Column: Image (Animates Right to Left) */}
            <div className="eb1a-whatis-img-col">
              <div className="eb1a-img-wrapper">
                <img 
                  src="https://images.unsplash.com/photo-1605130284535-11dd9eedc58a?auto=format&fit=crop&w=800&q=80" 
                  alt="Statue of Liberty at sunset" 
                  className="eb1a-statue-img" 
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* EB-1A Visa Requirements: Do You Qualify? Section */}
      <section className={`eb1a-requirements-section ${isRequirementsVisible ? 'in-view' : ''}`} ref={requirementsRef}>
        <div className="eb1a-requirements-container">
          <h2 className="requirements-main-heading">
            EB-1A Visa Requirements:<br />Do You Qualify?
          </h2>

          <p className="requirements-intro-p">
            USCIS assesses EB-1A petitions in two steps. First, it determines whether the petitioner meets at least <strong>three of the 10 criteria</strong> or has a <strong>one-time achievement</strong> like a Nobel Prize. Then, it conducts a final merits determination to decide if the petitioner truly demonstrates extraordinary ability. Most petitioners qualify by meeting at least 3 of the 10 criteria listed below:
          </p>

          <div className="criteria-table">
            {eb1aCriteria.map((row, idx) => (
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
            For more details on each of these criteria, check out our <a href="#contact" className="eb1a-inline-link">in-depth look into EB-1A eligibility criteria</a>.
          </p>

          <div className="requirements-cta-wrapper">
            <a href="#contact" className="btn-evaluate-pill btn-evaluate-profile">
              SEE IF YOU QUALIFY
            </a>
          </div>
        </div>
      </section>

      {/* Achieve Your Immigration Goals Section matching media_1788364480395.png */}
      <section className={`eb1a-goals-section ${isGoalsVisible ? 'in-view' : ''}`} ref={goalsRef}>
        <div className="eb1a-goals-container">
          
          <h2 className="goals-main-heading">
            Achieve Your Immigration Goals with<br />Experienced EB-1A Lawyers
          </h2>

          <div className="goals-block goals-delay-1">
            <h3 className="goals-block-title">Self-Sponsored Petition Experts</h3>
            <p className="goals-block-p">
              We specialize in self-sponsored green card petitions like the EB-1A. Our team provides expert guidance and personalized support to help you navigate the complex immigration process and maximize your chances of success based on your unique qualifications and achievements.
            </p>
          </div>

          <div className="goals-block goals-delay-2">
            <h3 className="goals-block-title">Global Reach, Local Support</h3>
            <p className="goals-block-p">
              With over 450 team members across the U.S., Latin America, and around the globe, we serve professionals worldwide with personalized guidance that feels close to home—wherever you are.
            </p>
          </div>

          <div className="goals-block goals-delay-3">
            <h3 className="goals-block-title">Strategic, Data-Driven Guidance</h3>
            <p className="goals-block-p">
              We create a strategy based on your background, career goals, and evolving immigration policies. By leveraging comprehensive USCIS data and staying current on trends, we maximize your chances of success with a customized approach.
            </p>
          </div>

          <div className="goals-block goals-delay-4">
            <h3 className="goals-block-title">Exclusive Technology Platform</h3>
            <p className="goals-block-p">
              Our proprietary case management system keeps your case moving efficiently, providing clear updates and next steps—giving you confidence and control throughout your journey.
            </p>
          </div>

          <div className="goals-block goals-delay-5">
            <h3 className="goals-block-title">Reputation for Excellence</h3>
            <p className="goals-block-p">
              With an AV rating from Martindale-Hubbell—the highest rating awarded based on peer reviews from other attorneys—and an A+ BBB rating, we're recognized for our excellence and client-focused service.
            </p>
          </div>

        </div>
      </section>

      {/* Frequently Asked Questions Section */}
      <section className={`eb1a-faq-section ${isFaqVisible ? 'in-view' : ''}`} ref={faqRef}>
        <div className="eb1a-faq-container">
          <h2 className="eb1a-faq-heading">Frequently Asked Questions about EB-1A</h2>

          <div className="eb1a-faq-accordion" onMouseLeave={() => setOpenFaqIndex(null)}>
            {eb1aFaqs.map((faq, idx) => (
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
            Have additional questions about your EB-1A eligibility? <a href="#contact" className="eb1a-inline-link">Schedule a consultation with our attorneys</a>.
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
