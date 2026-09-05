import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import RecognitionSection from '../../components/RecognitionSection';
import TestimonialsSection from '../../components/TestimonialsSection';
import BottomCtaBanner from '../../components/BottomCtaBanner';
import './Eb2NiwVisa.css';

export default function Eb2NiwVisa() {
  const [openFaqIndex, setOpenFaqIndex] = useState(null);

  const whatIsRef = useRef(null);
  const [isWhatIsVisible, setIsWhatIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setIsWhatIsVisible(entry.isIntersecting), { threshold: 0.1 });
    if (whatIsRef.current) observer.observe(whatIsRef.current);
    return () => {
      if (whatIsRef.current) observer.unobserve(whatIsRef.current);
    };
  }, []);

  const toggleFaq = (index) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  const dhanasarProngs = [
    {
      title: "Prong 1: Substantial Merit & National Importance",
      desc: "The proposed endeavor must possess both substantial merit (in business, STEM, healthcare, or education) and national importance to the U.S. economy or workforce."
    },
    {
      title: "Prong 2: Well-Positioned to Advance the Endeavor",
      desc: "The petitioner must demonstrate relevant education, skills, track record of success, current progress, and strategic plan showing capacity to advance the proposed endeavor."
    },
    {
      title: "Prong 3: On Balance, Beneficial to Waive PERM",
      desc: "On balance, it must be advantageous to the United States to waive the job offer and labor certification requirements, taking into account urgency, innovation, and field dynamics."
    }
  ];

  const eb2niwFaqs = [
    {
      question: 'What is the "Dhanasar" framework for EB-2 NIW?',
      answer: 'Established in the landmark 2016 USCIS precedent Matter of Dhanasar, the three-prong test requires demonstrating that your proposed endeavor has substantial merit and national importance, that you are well-positioned to advance it, and that on balance it is beneficial to the U.S. to waive the job offer requirement.'
    },
    {
      question: 'Can I self-petition for an EB-2 NIW green card?',
      answer: 'Yes! The primary advantage of the National Interest Waiver is that it waives the requirement for a U.S. employer sponsor and labor certification. You can self-petition on your own behalf.'
    },
    {
      question: 'Do I need a PhD to qualify for an EB-2 NIW?',
      answer: 'No. While an advanced degree (Master’s or PhD) satisfies the initial EB-2 requirement, individuals with a Bachelor’s degree plus at least 5 years of progressive post-baccalaureate experience, or those qualifying under "exceptional ability", can also qualify.'
    },
    {
      question: 'Can I request Premium Processing for EB-2 NIW?',
      answer: 'Yes. USCIS offers Premium Processing (Form I-907) for EB-2 NIW I-140 petitions, providing a guaranteed adjudication decision or action within 45 calendar days.'
    },
    {
      question: 'How long does the EB-2 NIW process take?',
      answer: 'Initial I-140 adjudication takes 45 days with Premium Processing or 4-8 months with standard processing. Final green card issuance depends on Visa Bulletin priority date availability for your country of birth.'
    }
  ];

  return (
    <div className="eb2niw-visa-page">
      {/* Hero Section matching exact colombohurdlaw.com practice-hero specifications */}
      <section className="practice-hero-banner">
        <div className="practice-hero-container">
          <div className="practice-hero-grid">
            
            {/* Left Content Column */}
            <div className="practice-hero-content">
              <h1 className="practice-hero-title">
                EB-2 NIW Visa Lawyers: National Interest Waiver
              </h1>
              <p className="practice-hero-description">
                The EB-2 National Interest Waiver (NIW) allows advanced degree professionals and individuals of exceptional ability to secure U.S. permanent residency without requiring a U.S. job offer or labor certification.
              </p>

              <ul className="hero-bullet-list">
                <li className="hero-bullet-item">
                  <span className="green-check-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </span>
                  <span>Self-petitioning allowed—no employer sponsor required.</span>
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
                  <span>Premium Processing available for a 45-day decision.</span>
                </li>
              </ul>
            </div>

            {/* Right Column: White Questionnaire Box */}
            <div className="practice-hero-card-col">
              <div className="questionnaire-card">
                <h3 className="questionnaire-card-title">
                  See if you qualify for EB-2 NIW—<br />complete our questionnaire.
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

      {/* What Is the EB-2 NIW Visa? Section */}
      <section className={`eb2niw-whatis-section ${isWhatIsVisible ? 'in-view' : ''}`} ref={whatIsRef}>
        <div className="eb2niw-whatis-container">
          <div className="eb2niw-whatis-grid">
            
            {/* Left Column: Narrative & Features (Animates Bottom to Top) */}
            <div className="eb2niw-whatis-content">
              <h2 className="eb2niw-whatis-heading">What Is the EB-2 NIW Visa?</h2>
              
              <p className="eb2niw-whatis-p">
                The Employment-Based Second Preference National Interest Waiver (EB-2 NIW) is an immigration pathway for professionals holding an advanced degree or exceptional ability whose work substantially benefits the United States. Under the landmark <em>Matter of Dhanasar</em> legal framework, petitioners can waive the traditional job offer requirement and PERM labor certification.
              </p>
              
              <p className="eb2niw-whatis-p">
                Our experienced EB-2 NIW lawyers work closely with scientists, engineers, tech founders, healthcare professionals, and business executives to formulate a compelling proposed endeavor that satisfies all three Dhanasar prongs.
              </p>

              {/* 2x2 Feature Checkmark Grid */}
              <div className="eb2niw-features-grid">
                <div className="eb2niw-feature-item">
                  <span className="feature-check-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </span>
                  <span>Permanent residency</span>
                </div>

                <div className="eb2niw-feature-item">
                  <span className="feature-check-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </span>
                  <span>Allows self-petitioning</span>
                </div>

                <div className="eb2niw-feature-item">
                  <span className="feature-check-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </span>
                  <span>Bypasses PERM labor certification</span>
                </div>

                <div className="eb2niw-feature-item">
                  <span className="feature-check-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </span>
                  <span>A path to U.S. citizenship</span>
                </div>
              </div>

              {/* CTA Button */}
              <div className="eb2niw-whatis-cta">
                <a href="#contact" className="btn-evaluate-pill btn-evaluate-profile">
                  START MY FREE VISA PROFILE REVIEW
                </a>
              </div>
            </div>

            {/* Right Column: Image (Animates Right to Left) */}
            <div className="eb2niw-whatis-img-col">
              <div className="eb2niw-img-wrapper">
                <img 
                  src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80" 
                  alt="Business professional planning proposed endeavor strategy" 
                  className="eb2niw-statue-img" 
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* EB-2 NIW Visa Requirements: Do You Qualify? Section */}
      <section className="eb2niw-requirements-section">
        <div className="eb2niw-requirements-container">
          <h2 className="requirements-main-heading">
            The Three Prongs of Matter of Dhanasar
          </h2>

          <div className="prongs-cards-grid">
            {dhanasarProngs.map((prong, idx) => (
              <div className="prong-card" key={idx}>
                <h3 className="prong-card-title">{prong.title}</h3>
                <p className="prong-card-desc">{prong.desc}</p>
              </div>
            ))}
          </div>

          <div className="requirements-cta-wrapper">
            <a href="#contact" className="btn-evaluate-pill btn-evaluate-profile">
              SEE IF YOU QUALIFY FOR EB-2 NIW
            </a>
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions Section */}
      <section className="eb2niw-faq-section">
        <div className="eb2niw-faq-container">
          <h2 className="eb2niw-faq-heading">Frequently Asked Questions</h2>

          <div className="eb2niw-faq-accordion">
            {eb2niwFaqs.map((faq, idx) => (
              <div 
                key={idx} 
                className={`faq-item ${openFaqIndex === idx ? 'is-open' : ''}`}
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
            Have questions about your EB-2 NIW proposed endeavor? <a href="#contact" className="eb2niw-inline-link">Schedule a evaluation with our legal team</a>.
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
