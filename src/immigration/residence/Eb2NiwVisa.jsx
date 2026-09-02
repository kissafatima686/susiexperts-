import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import RecognitionSection from '../../components/RecognitionSection';
import TestimonialsSection from '../../components/TestimonialsSection';
import BottomCtaBanner from '../../components/BottomCtaBanner';
import './Eb2NiwVisa.css';

export default function Eb2NiwVisa() {
  const [openFaqIndex, setOpenFaqIndex] = useState(null);

  const toggleFaq = (index) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  const eb2niwCriteria = [
    { left: "Advanced Degree (Master's / Ph.D. or B.S. + 5 yrs)", right: "10+ Years of Full-Time Professional Experience" },
    { left: "Proposed Endeavor of National Importance", right: "Official Academic Degree Records & Transcripts" },
    { left: "Evidence of High Salary or Compensation", right: "Membership in Professional Associations" },
    { left: "Recognition for Significant Industry Contributions", right: "License or Professional Certification to Practice" }
  ];

  const eb2niwFaqs = [
    {
      question: 'What is the EB-2 National Interest Waiver (NIW)?',
      answer: 'The EB-2 NIW is an employment-based second preference green card pathway that waives the job offer and labor certification (PERM) requirement because the petitioner\'s work is of substantial merit and national importance to the United States.'
    },
    {
      question: 'Can I self-petition for an EB-2 NIW visa?',
      answer: 'Yes! Because the job offer requirement is waived under the National Interest Waiver, you can self-petition without an employer sponsor or a PERM labor certification.'
    },
    {
      question: 'What are the Matter of Dhanasar criteria for EB-2 NIW?',
      answer: 'USCIS evaluates NIW petitions using the 3-prong Dhanasar framework: (1) Your proposed endeavor has substantial merit and national importance, (2) You are well-positioned to advance the endeavor, and (3) On balance, waiving the job offer requirement substantially benefits the United States.'
    },
    {
      question: 'What is the difference between an Advanced Degree and Exceptional Ability?',
      answer: 'To qualify for EB-2, you must either hold an Advanced Degree (Master\'s, Ph.D., or Bachelor\'s plus 5 years of progressive post-degree experience) OR demonstrate Exceptional Ability by satisfying at least 3 of 6 USCIS regulatory criteria.'
    },
    {
      question: 'What is the process of applying for an EB-2 NIW visa?',
      answer: 'The process involves preparing Form I-140 with a comprehensive endeavor strategy, expert opinion letters, and Dhanasar evidentiary exhibits, submitting to USCIS (with optional 45-day Premium Processing), and filing for Adjustment of Status (Form I-485) when your priority date is current.'
    },
    {
      question: 'How long does EB-2 NIW processing take?',
      answer: 'Form I-140 Premium Processing provides a USCIS decision in 45 business days. Standard processing takes 6 to 12 months. Priority date availability depends on your country of birth according to the monthly State Department Visa Bulletin.'
    },
    {
      question: 'How to choose an EB-2 NIW immigration lawyer?',
      answer: 'Choose an immigration law firm with a proven track record of EB-2 NIW approvals across STEM, business, entrepreneurship, and healthcare, with deep experience crafting customized Dhanasar proposed endeavor plans.'
    }
  ];

  return (
    <div className="eb2niw-visa-page">
      {/* Practice Hero Banner with 2-Column Grid */}
      <section className="practice-hero-banner">
        <div className="practice-hero-container">
          <div className="practice-hero-grid">
            
            {/* Left Column: Text & Checkmarks */}
            <div className="practice-hero-content">
              <h1 className="practice-hero-title">
                EB-2 NIW Visa Lawyers for<br />National Interest Waiver
              </h1>
              <p className="practice-hero-description">
                The EB-2 National Interest Waiver (NIW) allows individuals of exceptional ability or advanced degree holders to obtain a U.S. green card without an employer sponsor or PERM labor certification.
              </p>

              <ul className="hero-bullet-list">
                <li className="hero-bullet-item">
                  <span className="green-check-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </span>
                  <span>Self-petitioning permitted (No employer needed)</span>
                </li>
                <li className="hero-bullet-item">
                  <span className="green-check-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </span>
                  <span>Over 20 years representing global professionals</span>
                </li>
                <li className="hero-bullet-item">
                  <span className="green-check-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </span>
                  <span>Thousands of EB-2 NIW green cards approved</span>
                </li>
              </ul>
            </div>

            {/* Right Column: Questionnaire Card */}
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
      <section className="eb2niw-whatis-section">
        <div className="eb2niw-whatis-container">
          <div className="eb2niw-whatis-grid">
            
            {/* Left Column: Narrative & Features */}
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

            {/* Right Column: Image */}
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
            EB-2 NIW Visa Requirements:<br />Do You Qualify?
          </h2>

          <p className="requirements-intro-p">
            USCIS assesses EB-2 NIW petitions in two stages. First, the petitioner must qualify under EB-2 by holding an <strong>Advanced Degree</strong> or demonstrating <strong>Exceptional Ability</strong>. Second, the petitioner must satisfy the 3-prong <strong>Matter of Dhanasar framework</strong> to justify waiving the PERM labor certification requirement:
          </p>

          <div className="criteria-table">
            {eb2niwCriteria.map((row, idx) => (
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
            For more details on each of these criteria, check out our <a href="#contact" className="eb2niw-inline-link">in-depth look into EB-2 NIW eligibility criteria</a>.
          </p>

          <div className="requirements-cta-wrapper">
            <a href="#contact" className="btn-evaluate-pill btn-evaluate-profile">
              SEE IF YOU QUALIFY
            </a>
          </div>
        </div>
      </section>

      {/* Achieve Your Immigration Goals Section */}
      <section className="eb2niw-goals-section">
        <div className="eb2niw-goals-container">
          
          <h2 className="goals-main-heading">
            Achieve Your Immigration Goals with<br />Experienced EB-2 NIW Lawyers
          </h2>

          <div className="goals-block">
            <h3 className="goals-h3">Self-Sponsored NIW Petition Experts</h3>
            <p className="goals-p">
              We specialize in self-sponsored green card petitions like the EB-2 NIW. Our team provides expert guidance and personalized support to help you navigate the complex immigration process and maximize your chances of success based on your unique qualifications and proposed endeavor.
            </p>
          </div>

          <div className="goals-block">
            <h3 className="goals-h3">Global Reach, Local Support</h3>
            <p className="goals-p">
              With over 450 team members across the U.S., Latin America, and around the globe, we serve professionals worldwide with personalized guidance that feels close to home—wherever you are.
            </p>
          </div>

          <div className="goals-block">
            <h3 className="goals-h3">Strategic, Data-Driven Guidance</h3>
            <p className="goals-p">
              We create a strategy based on your background, career goals, and evolving USCIS adjudication policies. By leveraging comprehensive USCIS data, we maximize your chances of success with a customized Dhanasar approach.
            </p>
          </div>

          <div className="goals-block">
            <h3 className="goals-h3">Exclusive Technology Platform</h3>
            <p className="goals-p">
              Our proprietary client portal gives you 24/7 visibility into your case status, secure document uploads, and direct communication with your dedicated legal team throughout your EB-2 NIW petition journey.
            </p>
          </div>

        </div>
      </section>

      {/* Frequently Asked Questions about EB-2 NIW Section */}
      <section className="eb2niw-faq-section">
        <div className="eb2niw-faq-container">
          <h2 className="faq-main-heading">
            Frequently Asked Questions about EB-2 NIW
          </h2>

          <div className="faq-accordion-list">
            {eb2niwFaqs.map((faq, idx) => (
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

      {/* Learn More about the EB-2 NIW Visa (Resources Section) */}
      <section className="eb2niw-resources-section">
        <div className="eb2niw-resources-container">
          <div className="resources-header">
            <span className="cursive-tag-gold">Resources</span>
            <h2 className="resources-main-heading">
              Learn More about the EB-2 NIW Visa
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
                    alt="Scientist in lab" 
                    className="resource-card-img" 
                  />
                </div>
                <div className="resource-card-body">
                  <h3 className="resource-card-title">
                    EB-2 NIW Complete Guide: Dhanasar Prongs, Process, &amp; Timeline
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
                    EB-2 NIW Requirements: In-Depth Look At National Importance Criteria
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
                    What to Expect in EB-2 NIW Processing Times &amp; Visa Bulletin in 2026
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
      <section className="eb2niw-news-section">
        <div className="eb2niw-news-container">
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
                    alt="USCIS NIW Endeavor Evaluation" 
                    className="featured-banner-img" 
                  />
                  <div className="featured-banner-overlay">
                    <div className="overlay-content">
                      <h4 className="overlay-h4">Will USCIS Count Your Endeavor as Nationally Important?</h4>
                      <p className="overlay-p">What the Dhanasar framework actually requires for EB-2 NIW</p>
                    </div>
                  </div>
                </div>
                <h3 className="featured-card-title">
                  The EB-2 NIW Endeavor Standard: What USCIS Is Actually Evaluating Under Dhanasar
                </h3>
              </Link>
            </div>

            {/* Right Column: 2 Cards Stack + View All */}
            <div className="news-right-col">
              <div className="news-cards-stack">
                <Link to="/news" className="news-stack-card">
                  <h3 className="stack-card-title">
                    EB-1A vs EB-2 NIW in 2026: Which One USCIS Is Favoring Right Now?
                  </h3>
                </Link>

                <Link to="/news" className="news-stack-card">
                  <h3 className="stack-card-title">
                    EB-2 NIW Expert Letters: How USCIS Evaluates Industry Standing and Impact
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
