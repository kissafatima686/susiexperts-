import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import RecognitionSection from '../../components/RecognitionSection';
import TestimonialsSection from '../../components/TestimonialsSection';
import BottomCtaBanner from '../../components/BottomCtaBanner';
import './Eb1aVisa.css';

export default function Eb1aVisa() {
  const [openFaqIndex, setOpenFaqIndex] = useState(null);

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
      {/* Practice Hero Banner with 2-Column Grid */}
      <section className="practice-hero-banner">
        <div className="practice-hero-container">
          <div className="practice-hero-grid">
            
            {/* Left Column: Text & Checkmarks */}
            <div className="practice-hero-content">
              <h1 className="practice-hero-title">
                EB-1A Visa Lawyers for<br />Extraordinary Ability
              </h1>
              <p className="practice-hero-description">
                The EB-1A visa is designed for individuals with extraordinary ability in sciences, arts, education, business, or athletics. If you've been recognized nationally or internationally for your work, this visa could be your direct path to a green card—no job offer needed.
              </p>

              <ul className="hero-bullet-list">
                <li className="hero-bullet-item">
                  <span className="green-check-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </span>
                  <span>No employer sponsorship needed</span>
                </li>
                <li className="hero-bullet-item">
                  <span className="green-check-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </span>
                  <span>Over 20 years representing clients worldwide</span>
                </li>
                <li className="hero-bullet-item">
                  <span className="green-check-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </span>
                  <span>Thousands of U.S. green cards approved</span>
                </li>
              </ul>
            </div>

            {/* Right Column: Questionnaire Card */}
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
      <section className="eb1a-whatis-section">
        <div className="eb1a-whatis-container">
          <div className="eb1a-whatis-grid">
            
            {/* Left Column: Narrative & Features */}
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

            {/* Right Column: Image */}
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

      {/* EB-1A Visa Requirements: Do You Qualify? Section matching media_1788284384262.png & media_1788284394381.png */}
      <section className="eb1a-requirements-section">
        <div className="eb1a-requirements-container">
          <h2 className="requirements-main-heading">
            EB-1A Visa Requirements:<br />Do You Qualify?
          </h2>

          <p className="requirements-intro-p">
            USCIS assesses EB-1A petitions in two steps. First, it determines whether the petitioner meets at least <strong>three of the 10 criteria</strong> or has a <strong>one-time achievement</strong> like a Nobel Prize. Then, it conducts a final merits determination to decide if the petitioner truly demonstrates extraordinary ability. Most petitioners qualify by meeting at least 3 of the 10 criteria listed below:
          </p>

          <div className="criteria-table">
            {eb1aCriteria.map((row, idx) => (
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
            For more details on each of these criteria, check out our <a href="#contact" className="eb1a-inline-link">in-depth look into EB-1A eligibility criteria</a>.
          </p>

          <div className="requirements-cta-wrapper">
            <a href="#contact" className="btn-evaluate-pill btn-evaluate-profile">
              SEE IF YOU QUALIFY
            </a>
          </div>
        </div>
      </section>

      {/* Achieve Your Immigration Goals Section matching media_1788284848494.png */}
      <section className="eb1a-goals-section">
        <div className="eb1a-goals-container">
          
          <h2 className="goals-main-heading">
            Achieve Your Immigration Goals with<br />Experienced EB-1A Lawyers
          </h2>

          <div className="goals-block">
            <h3 className="goals-h3">Self-Sponsored Petition Experts</h3>
            <p className="goals-p">
              We specialize in self-sponsored green card petitions like the EB-1A. Our team provides expert guidance and personalized support to help you navigate the complex immigration process and maximize your chances of success based on your unique qualifications and achievements.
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
              We create a strategy based on your background, career goals, and evolving immigration policies. By leveraging comprehensive USCIS data and staying current on trends, we maximize your chances of success with a customized approach.
            </p>
          </div>

          <div className="goals-block">
            <h3 className="goals-h3">Exclusive Technology Platform</h3>
            <p className="goals-p">
              Our proprietary client portal gives you 24/7 visibility into your case status, secure document uploads, and direct communication with your dedicated legal team throughout your EB-1A petition journey.
            </p>
          </div>

        </div>
      </section>

      {/* Frequently Asked Questions about EB-1A Section matching media_1788284861954.png */}
      <section className="eb1a-faq-section">
        <div className="eb1a-faq-container">
          <h2 className="faq-main-heading">
            Frequently Asked Questions about EB-1A
          </h2>

          <div className="faq-accordion-list">
            {eb1aFaqs.map((faq, idx) => (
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

      {/* Learn More about the EB-1A Visa (Resources Section) matching media_1788285328153.png */}
      <section className="eb1a-resources-section">
        <div className="eb1a-resources-container">
          <div className="resources-header">
            <span className="cursive-tag-gold">Resources</span>
            <h2 className="resources-main-heading">
              Learn More about the EB-1A Visa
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
                    EB-1A Complete Guide: Requirements, Process, &amp; Timeline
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
                    EB-1A Requirements: In-Depth Look At Extraordinary Ability Eligibility Criteria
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
                    What to Expect in EB-1A Processing Times in 2026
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

      {/* Insights & News Section matching media_1788285313288.png */}
      <section className="eb1a-news-section">
        <div className="eb1a-news-container">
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
                    alt="USCIS Salary Evaluation" 
                    className="featured-banner-img" 
                  />
                  <div className="featured-banner-overlay">
                    <div className="overlay-content">
                      <h4 className="overlay-h4">Will USCIS Count Your Salary as Extraordinary?</h4>
                      <p className="overlay-p">What the high salary criterion actually requires</p>
                    </div>
                  </div>
                </div>
                <h3 className="featured-card-title">
                  The EB-1A High Salary Criterion: What USCIS Is Actually Evaluating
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
                    EB-1A Publications: How USCIS Evaluates its Impact and How You Can Strengthen Your Case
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
