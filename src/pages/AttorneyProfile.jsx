import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { TEAM_MEMBERS } from '../data/teamData';
import BottomCtaBanner from '../components/BottomCtaBanner';
import './AttorneyProfile.css';

export default function AttorneyProfile() {
  const { id } = useParams();
  const [copied, setCopied] = useState(false);

  // Find attorney by ID or default to Kristal Sanchez / first member if not found
  const attorney = TEAM_MEMBERS.find(m => m.id === id) || TEAM_MEMBERS[0];

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  if (!attorney) {
    return (
      <div className="attorney-profile-page">
        <div className="profile-not-found">
          <h2>Attorney Profile Not Found</h2>
          <p>We could not find the requested attorney profile.</p>
          <Link to="/our-people" className="btn-primary">Return to Our People</Link>
        </div>
        <BottomCtaBanner />
      </div>
    );
  }

  return (
    <div className="attorney-profile-page">
      
      {/* Still / Constant Floating Left Social Accounts Bar matching screenshot */}
      <div className="sticky-social-sidebar">
        <a 
          href="https://facebook.com" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="social-sidebar-btn facebook" 
          aria-label="Share on Facebook"
          title="Share on Facebook"
        >
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.99 3.66 9.12 8.44 9.88v-6.99H7.9v-2.89h2.54V9.8c0-2.51 1.49-3.89 3.78-3.89 1.09 0 2.23.19 2.23.19v2.47h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.45 2.89h-2.33v6.99C18.34 21.12 22 16.99 22 12z"/>
          </svg>
        </a>

        <a 
          href="https://linkedin.com" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="social-sidebar-btn linkedin" 
          aria-label="Share on LinkedIn"
          title="Share on LinkedIn"
        >
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/>
          </svg>
        </a>

        <button 
          onClick={handleCopyLink} 
          className={`social-sidebar-btn copy-link ${copied ? 'copied' : ''}`} 
          aria-label="Copy Profile Link"
          title={copied ? "Link Copied!" : "Copy Page Link"}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
            <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
          </svg>
        </button>

        {copied && (
          <span className="copied-tooltip">Link Copied!</span>
        )}
      </div>

      {/* Top Deep Navy Banner */}
      <section className="profile-hero-banner">
        <div className="profile-hero-inner">
          <div className="profile-hero-left">
            <div className="profile-portrait-card">
              <img 
                src={attorney.image} 
                alt={attorney.name} 
                className="profile-portrait-img"
              />
            </div>
          </div>
          <div className="profile-hero-right">
            <h1 className="profile-hero-name">{attorney.name}</h1>
            <p className="profile-hero-role">{attorney.role}</p>
          </div>
        </div>
      </section>

      {/* Main Grid Content Container */}
      <main className="profile-main-container">
        
        {/* Left Column: Phone + CTA Button */}
        <div className="profile-left-col">
          {/* Phone Number Link directly below image */}
          <div className="profile-phone-box">
            <a href={`tel:${(attorney.phone || '(407) 478-1111').replace(/[^0-9]/g, '')}`} className="profile-phone-link">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M6.62 10.79a15.053 15.053 0 006.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
              </svg>
              <span>{attorney.phone || '(407) 478-1111'}</span>
            </a>
          </div>

          {/* Gold Pill CTA Button directly below phone number */}
          <a href="/#contact" className="btn-profile-consultation">
            REQUEST A CONSULTATION
          </a>
        </div>

        {/* Right Column: Bio Paragraphs & Experience Details */}
        <div className="profile-right-col">
          
          {/* Biography Paragraphs on right of image */}
          <div className="profile-bio-text">
            {Array.isArray(attorney.bio) ? (
              attorney.bio.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))
            ) : (
              <p>{attorney.bio}</p>
            )}
          </div>

          {/* Section Divider Line */}
          <hr className="profile-hr" />

          {/* Knowledge & Experience Section */}
          <h2 className="profile-knowledge-title">Knowledge &amp; Experience</h2>

          <hr className="profile-hr" />

          {/* Education Sub-section */}
          {attorney.education && attorney.education.length > 0 && (
            <div className="profile-detail-block">
              <h3 className="profile-detail-subtitle">Education</h3>
              <ul className="profile-bullet-list">
                {attorney.education.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
              <hr className="profile-hr" />
            </div>
          )}

          {/* Memberships Sub-section */}
          {attorney.memberships && attorney.memberships.length > 0 && (
            <div className="profile-detail-block">
              <h3 className="profile-detail-subtitle">Memberships</h3>
              <ul className="profile-bullet-list">
                {attorney.memberships.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
              <hr className="profile-hr" />
            </div>
          )}

          {/* Languages Sub-section */}
          {attorney.languages && attorney.languages.length > 0 && (
            <div className="profile-detail-block">
              <h3 className="profile-detail-subtitle">Languages</h3>
              <ul className="profile-bullet-list">
                {attorney.languages.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>
          )}

        </div>
      </main>

      {/* Bottom CTA Banner matching Image 2 */}
      <BottomCtaBanner />
    </div>
  );
}
