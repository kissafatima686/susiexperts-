import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import RecognitionSection from '../../components/RecognitionSection';
import TestimonialsSection from '../../components/TestimonialsSection';
import BottomCtaBanner from '../../components/BottomCtaBanner';
import './O1aVisa.css';

export default function O1aVisa() {
  const [openFaqIndex, setOpenFaqIndex] = useState(null);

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
      <section className="o1a-whatis-section">
        <div className="o1a-whatis-container">
          <div className="o1a-whatis-grid">
            
            {/* Left Column: Narrative & Features */}
            <div className="o1a-whatis-content">
              <h2 className="o1a-whatis-heading">What Is the O-1A Visa?</h2>
              
              <p className="o1a-whatis-p">
                The O-1A non-immigrant visa is designed for foreign individuals who have demonstrated extraordinary ability in science, education, business, or athletics by sustained national or international acclaim. To qualify, petitioners must demonstrate that they belong to the top small percentage of expertise in their field.
              </p>
              
              <p className="o1a-whatis-p">
                Our experienced O-1A immigration lawyers guide founders, researchers, tech leaders, and elite executives to compile persuasive evidentiary filings, peer advisory letters, and employment itineraries that guarantee full USCIS compliance.
              </p>

              {/* 2x2 Feature Checkmark Grid */}
              <div className="o1a-features-grid">
                <div className="o1a-feature-item">
                  <span className="feature-check-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </span>
                  <span>No annual lottery or quotas</span>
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
                  <span>Indefinite extension capability</span>
                </div>

                <div className="o1a-feature-item">
                  <span className="feature-check-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </span>
                  <span>Direct bridge to Green Card</span>
                </div>
              </div>

              {/* CTA Button */}
              <div className="o1a-whatis-cta">
                <a href="#contact" className="btn-evaluate-pill btn-evaluate-profile">
                  START MY FREE VISA PROFILE REVIEW
                </a>
              </div>
            </div>

            {/* Right Column: Image */}
            <div className="o1a-whatis-img-col">
              <div className="o1a-img-wrapper">
                <img 
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80" 
                  alt="High performing professional team" 
                  className="o1a-statue-img" 
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* O-1A Visa Requirements: Do You Qualify? Section */}
      <section className="o1a-requirements-section">
        <div className="o1a-requirements-container">
          <h2 className="requirements-main-heading">
            O-1A Visa Requirements:<br />Do You Qualify?
          </h2>

          <p className="requirements-intro-p">
            USCIS assesses O-1A petitions based on documentary evidence of extraordinary ability. Petitioners must demonstrate a major international award (such as a Nobel Prize) or satisfy at least <strong>three of the 8 criteria</strong> listed below:
          </p>

          <div className="criteria-table">
            {o1aCriteria.map((row, idx) => (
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
      <section className="o1a-goals-section">
        <div className="o1a-goals-container">
          
          <h2 className="goals-main-heading">
            Achieve Your Immigration Goals with<br />Experienced O-1A Lawyers
          </h2>

          <div className="goals-block">
            <h3 className="goals-h3">Extraordinary Ability Petition Experts</h3>
            <p className="goals-p">
              We specialize in non-immigrant extraordinary ability petitions like the O-1A. Our team provides expert guidance and personalized support to help you navigate the complex immigration process and maximize your chances of success based on your unique qualifications.
            </p>
          </div>

          <div className="goals-block">
            <h3 className="goals-h3">Global Reach, Local Support</h3>
            <p className="goals-p">
              With over 450 team members across the U.S., Latin America, and around the globe, we serve top talent worldwide with personalized guidance that feels close to home—wherever you are.
            </p>
          </div>

          <div className="goals-block">
            <h3 className="goals-h3">Strategic, Data-Driven Guidance</h3>
            <p className="goals-p">
              We create a strategy based on your background, career goals, and evolving USCIS adjudication policies. By leveraging comprehensive USCIS data, we maximize your chances of approval.
            </p>
          </div>

          <div className="goals-block">
            <h3 className="goals-h3">Exclusive Technology Platform</h3>
            <p className="goals-p">
              Our proprietary client portal gives you 24/7 visibility into your case status, secure document uploads, and direct communication with your dedicated legal team throughout your O-1A petition journey.
            </p>
          </div>

        </div>
      </section>

      {/* Frequently Asked Questions about O-1A Section */}
      <section className="o1a-faq-section">
        <div className="o1a-faq-container">
          <h2 className="faq-main-heading">
            Frequently Asked Questions about O-1A
          </h2>

          <div className="faq-accordion-list">
            {o1aFaqs.map((faq, idx) => (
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

      {/* Learn More about the O-1A Visa (Resources Section) */}
      <section className="o1a-resources-section">
        <div className="o1a-resources-container">
          <div className="resources-header">
            <span className="cursive-tag-gold">Resources</span>
            <h2 className="resources-main-heading">
              Learn More about the O-1A Visa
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
                    O-1A Complete Guide: Requirements, Agent Sponsorship, &amp; Timeline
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
                    O-1A Requirements: In-Depth Look At Extraordinary Ability Criteria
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
                    Transitioning from O-1A to EB-1A Green Card in 2026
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
      <section className="o1a-news-section">
        <div className="o1a-news-container">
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
                    alt="USCIS O-1A Itinerary Evaluation" 
                    className="featured-banner-img" 
                  />
                  <div className="featured-banner-overlay">
                    <div className="overlay-content">
                      <h4 className="overlay-h4">Will USCIS Approve Your O-1A Itinerary &amp; Agent Sponsorship?</h4>
                      <p className="overlay-p">What the agent filing rules require for O-1A visas</p>
                    </div>
                  </div>
                </div>
                <h3 className="featured-card-title">
                  The O-1A Agent Sponsorship Standard: What USCIS Is Actually Evaluating
                </h3>
              </Link>
            </div>

            {/* Right Column: 2 Cards Stack + View All */}
            <div className="news-right-col">
              <div className="news-cards-stack">
                <Link to="/news" className="news-stack-card">
                  <h3 className="stack-card-title">
                    O-1A vs H-1B in 2026: Why STEM Founders and Tech Leaders Are Choosing O-1A
                  </h3>
                </Link>

                <Link to="/news" className="news-stack-card">
                  <h3 className="stack-card-title">
                    O-1A Peer Advisory Letters: How to Obtain Strong Labor &amp; Management Opinions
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
