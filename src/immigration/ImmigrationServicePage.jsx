import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { immigrationServices } from './immigrationData';
import './ImmigrationServicePage.css';

export default function ImmigrationServicePage() {
  const { serviceSlug } = useParams();
  const service = immigrationServices[serviceSlug] || immigrationServices['business-immigration-lawyers'];

  return (
    <div className="immigration-service-page">
      
      {/* Dark Navy Hero Header */}
      <section className="service-hero-banner">
        <div className="service-hero-inner">
          <div className="service-breadcrumbs">
            <Link to="/" className="crumb-link">Home</Link>
            <span className="crumb-sep">/</span>
            <span className="crumb-cat">{service.category}</span>
            <span className="crumb-sep">/</span>
            <span className="crumb-current">{service.title}</span>
          </div>

          <h1 className="service-hero-title">{service.title}</h1>
          <p className="service-hero-subtitle">{service.subtitle}</p>
        </div>
      </section>

      {/* Main Content Area */}
      <div className="service-main-container">
        <div className="service-content-grid">
          
          {/* Main Left Content */}
          <div className="service-primary-col">
            <div className="service-overview-card">
              <h2 className="service-section-heading">Overview</h2>
              <p className="service-overview-text">{service.overview}</p>
            </div>

            <div className="service-section-block">
              <h3 className="service-block-heading">Key Services &amp; Coverage</h3>
              <ul className="service-bullet-list">
                {service.details.map((detail, idx) => (
                  <li key={idx}>{detail}</li>
                ))}
              </ul>
            </div>

            <div className="service-section-block">
              <h3 className="service-block-heading">Why Choose Colombo &amp; Hurd</h3>
              <ul className="service-bullet-list check-list">
                {service.experience.map((exp, idx) => (
                  <li key={idx}>{exp}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Sidebar Consultation Card */}
          <div className="service-sidebar-col">
            <div className="service-cta-card">
              <h3 className="cta-card-title">Schedule a Consultation</h3>
              <p className="cta-card-text">
                Speak directly with an experienced business immigration legal strategist to evaluate your case and build a custom visa roadmap.
              </p>
              
              <div className="cta-phone-box">
                <span className="cta-phone-label">Call Our Office</span>
                <a href="tel:4074781111" className="cta-phone-number">(407) 478-1111</a>
              </div>

              <a href="#contact" className="btn-sidebar-consultation">
                Request A Consultation
              </a>
            </div>

            {/* Quick Links Card */}
            <div className="service-quick-links-card">
              <h4 className="quick-links-title">Other Immigration Services</h4>
              <ul className="quick-links-list">
                <li><Link to="/immigration/eb-1a-visa">EB-1A Extraordinary Ability</Link></li>
                <li><Link to="/immigration/eb-2-niw-visa">EB-2 National Interest Waiver</Link></li>
                <li><Link to="/immigration/o-1-visas">O-1 Extraordinary Talent</Link></li>
                <li><Link to="/immigration/e-2-visa">E-2 Investor Visas</Link></li>
                <li><Link to="/immigration/federal-immigration-litigation">Federal Immigration Litigation</Link></li>
              </ul>
            </div>

          </div>

        </div>
      </div>

    </div>
  );
}
