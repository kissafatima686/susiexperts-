import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [newsMegaOpen, setNewsMegaOpen] = useState(false);
  const location = useLocation();

  const megaTimerRef = useRef(null);
  const newsMegaTimerRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Whenever the URL route changes, close all mega dropdowns immediately
  useEffect(() => {
    closeAllDropdowns();
  }, [location.pathname]);

  const closeAllDropdowns = () => {
    if (megaTimerRef.current) clearTimeout(megaTimerRef.current);
    if (newsMegaTimerRef.current) clearTimeout(newsMegaTimerRef.current);
    setMegaOpen(false);
    setNewsMegaOpen(false);
  };

  const handleMegaEnter = () => {
    if (megaTimerRef.current) clearTimeout(megaTimerRef.current);
    setNewsMegaOpen(false);
    setMegaOpen(true);
  };

  const handleMegaLeave = () => {
    if (megaTimerRef.current) clearTimeout(megaTimerRef.current);
    megaTimerRef.current = setTimeout(() => {
      setMegaOpen(false);
    }, 250); // Responsive 250ms buffer
  };

  const handleNewsEnter = () => {
    if (newsMegaTimerRef.current) clearTimeout(newsMegaTimerRef.current);
    setMegaOpen(false);
    setNewsMegaOpen(true);
  };

  const handleNewsLeave = () => {
    if (newsMegaTimerRef.current) clearTimeout(newsMegaTimerRef.current);
    newsMegaTimerRef.current = setTimeout(() => {
      setNewsMegaOpen(false);
    }, 250); // Responsive 250ms buffer
  };

  // Determine if current page top has dark background hero (like Attorney Profile / Home / Immigration Services / About Us)
  const isDarkHeroPage = location.pathname === '/' || 
                         location.pathname.startsWith('/our-people/') || 
                         location.pathname.startsWith('/immigration/') ||
                         location.pathname.startsWith('/about');

  return (
    <header className={`navbar-header ${scrolled ? 'scrolled' : ''} ${isDarkHeroPage ? 'theme-dark-top' : 'theme-light-top'} ${megaOpen || newsMegaOpen ? 'mega-hovered' : ''}`}>
      <div className="navbar-container-inner">
        
        {/* Top Utility Bar */}
        <div className="navbar-top-utility">
          <a href="#payment" className="utility-item">Make a Payment</a>
          <span className="utility-item lang-item">
            <span className="flag-emoji">🇪🇸</span> Español
          </span>
          <span className="utility-item lang-item">
            <span className="flag-emoji">🇧🇷</span> Português
          </span>
        </div>

        {/* Main Nav Row */}
        <nav className="navbar-main-row">
          
          {/* Logo with logo.png and name VISA EXPERTS */}
          <Link to="/" className="navbar-brand" onClick={closeAllDropdowns}>
            <img src="/logo.png" alt="Visa Experts Logo" className="brand-logo-img" />
            <span className="brand-title">VISA EXPERTS</span>
          </Link>

          {/* Navigation Menu & Action Button on Right */}
          <div className="navbar-right-section">
            <ul className="nav-links-menu">
              <li>
                <Link to="/our-people" className={`nav-link ${location.pathname.startsWith('/our-people') ? 'active' : ''}`} onClick={closeAllDropdowns}>
                  Our People
                </Link>
              </li>

              {/* Immigration Services Mega Dropdown */}
              <li 
                className={`nav-dropdown mega-dropdown ${megaOpen ? 'is-open' : ''}`}
                onMouseEnter={handleMegaEnter}
                onMouseLeave={handleMegaLeave}
              >
                <Link to="/immigration/business-immigration-lawyers" className={`nav-link nav-link-mega ${location.pathname.startsWith('/immigration') || megaOpen ? 'active' : ''}`} onClick={closeAllDropdowns}>
                  Immigration Services
                  <svg className="chevron-arrow" viewBox="0 0 10 6" fill="none" stroke="currentColor">
                    <path d="M1 1L5 5L9 1" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </Link>

                {/* Full-width Dark Navy Dropdown Area */}
                <div className="mega-menu-dropdown" onClick={closeAllDropdowns}>
                  <div className="mega-menu-white-box">
                    <div className="mega-menu-inner">
                      
                      {/* Column 1: Deep Navy Left Card */}
                      <div className="mega-card navy-card">
                        <h4 className="mega-card-title">Immigration Services</h4>
                        <ul className="mega-menu-list">
                          <li><Link to="/immigration/business-immigration-lawyers" onClick={closeAllDropdowns}>Business Immigration Lawyers</Link></li>
                          <li><Link to="/immigration/investor-visa-lawyers" onClick={closeAllDropdowns}>Investor Visa Lawyers</Link></li>
                          <li><Link to="/immigration/founders-startups" onClick={closeAllDropdowns}>Immigration for Founders &amp; Startups</Link></li>
                          <li><Link to="/immigration/corporate-concierge" onClick={closeAllDropdowns}>Corporate Concierge Immigration Services</Link></li>
                          <li><Link to="/immigration/federal-immigration-litigation" onClick={closeAllDropdowns}>Federal Immigration Litigation</Link></li>
                        </ul>
                      </div>

                      {/* Column 2: Warm Beige Center Card */}
                      <div className="mega-card beige-card">
                        <div className="mega-subcol">
                          <h4 className="mega-card-subtitle">Permanent Residence (Green Card) Visas</h4>
                          <ul className="mega-menu-list dark-text">
                            <li><Link to="/immigration/eb-1a-visa" onClick={closeAllDropdowns}>EB-1A Visa</Link></li>
                            <li><Link to="/immigration/eb-1b-visa" onClick={closeAllDropdowns}>EB-1B Visa</Link></li>
                            <li><Link to="/immigration/eb-2-niw-visa" onClick={closeAllDropdowns}>EB-2 NIW Visa</Link></li>
                            <li><Link to="/immigration/eb-5-visa" onClick={closeAllDropdowns}>EB-5 Visa</Link></li>
                          </ul>
                        </div>

                        <div className="mega-subcol">
                          <h4 className="mega-card-subtitle">Non-Immigrant Visas</h4>
                          <ul className="mega-menu-list dark-text">
                            <li><Link to="/immigration/o-1-visas" onClick={closeAllDropdowns}>O-1 Visas</Link></li>
                            <li><Link to="/immigration/l-1-visas" onClick={closeAllDropdowns}>L-1 Visas (L-1A &amp; L-1B)</Link></li>
                            <li><Link to="/immigration/e-1-visa" onClick={closeAllDropdowns}>E-1 Visa</Link></li>
                            <li><Link to="/immigration/e-2-visa" onClick={closeAllDropdowns}>E-2 Visa</Link></li>
                          </ul>
                        </div>
                      </div>

                      {/* Column 3: Gold/Tan Testimonial Card */}
                      <div className="mega-card gold-card">
                        <blockquote className="mega-testimonial-quote">
                          "I highly recommend Colombo &amp; Hurd. Their team is not only professional but also incredibly dedicated to their clients."
                        </blockquote>
                        <a href="/#testimonials" className="mega-testimonial-link" onClick={closeAllDropdowns}>
                          <span>Read More Testimonials</span>
                          <div className="mega-arrow-circle">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                              <line x1="7" y1="17" x2="17" y2="7"></line>
                              <polyline points="7 7 17 7 17 17"></polyline>
                            </svg>
                          </div>
                        </a>
                      </div>

                    </div>
                  </div>
                </div>
              </li>

              {/* Case Studies Link */}
              <li>
                <Link to="/case-studies" className={`nav-link ${location.pathname.startsWith('/case-studies') || location.pathname.startsWith('/cases') ? 'active' : ''}`} onClick={closeAllDropdowns}>
                  Case Studies
                </Link>
              </li>

              {/* News & Resources Mega Dropdown */}
              <li 
                className={`nav-dropdown mega-dropdown ${newsMegaOpen ? 'is-open' : ''}`}
                onMouseEnter={handleNewsEnter}
                onMouseLeave={handleNewsLeave}
              >
                <a href="/#resources" className={`nav-link nav-link-mega ${newsMegaOpen ? 'active' : ''}`}>
                  News &amp; Resources
                  <svg className="chevron-arrow" viewBox="0 0 10 6" fill="none" stroke="currentColor">
                    <path d="M1 1L5 5L9 1" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>

                {/* Full-width Dark Navy Dropdown Area */}
                <div className="mega-menu-dropdown" onClick={closeAllDropdowns}>
                  <div className="mega-menu-white-box">
                    <div className="mega-menu-inner">
                      
                      {/* Column 1: Deep Navy Left Card - Complete Visa Guides */}
                      <div className="mega-card navy-card">
                        <h4 className="mega-card-title">Complete Visa Guides</h4>
                        <ul className="mega-menu-list">
                          <li><Link to="/immigration/eb-1a-visa" onClick={closeAllDropdowns}>EB-1A Complete Guide</Link></li>
                          <li><Link to="/immigration/eb-2-niw-visa" onClick={closeAllDropdowns}>EB-2 NIW Complete Guide</Link></li>
                          <li><Link to="/immigration/o-1-visas" onClick={closeAllDropdowns}>O-1 Visa Complete Guide</Link></li>
                          <li><Link to="/immigration/eb-5-visa" onClick={closeAllDropdowns}>EB-5 Visa Complete Guide</Link></li>
                          <li><Link to="/immigration/e-2-visa" onClick={closeAllDropdowns}>E-2 Visa Complete Guide</Link></li>
                        </ul>
                      </div>

                      {/* Column 2: Warm Beige Center Card - Popular Resources & Immigration News */}
                      <div className="mega-card beige-card">
                        <div className="mega-subcol">
                          <h4 className="mega-card-subtitle">Popular Resources</h4>
                          <ul className="mega-menu-list dark-text">
                            <li><a href="/#resources" onClick={closeAllDropdowns}>What to Expect: EB-1A Processing Times</a></li>
                            <li><a href="/#resources" onClick={closeAllDropdowns}>EB-2 NIW Processing Times</a></li>
                            <li><a href="/#resources" onClick={closeAllDropdowns}>How to Find a Sponsor for Your O-1 Visa</a></li>
                            <li><a href="/#resources" onClick={closeAllDropdowns}>Innovative EB-5 Loan Models</a></li>
                          </ul>
                        </div>

                        <div className="mega-subcol">
                          <h4 className="mega-card-subtitle">Immigration News</h4>
                          <ul className="mega-menu-list dark-text">
                            <li><a href="/#resources" onClick={closeAllDropdowns}>What USCIS Looks for in EB-2 NIW Petitions: Insights from a Former USCIS Adjudicator</a></li>
                            <li><a href="/#resources" onClick={closeAllDropdowns}>How to Read the Visa Bulletin: A Step-by-Step Guide for EB-1 and EB-2 Applicants</a></li>
                          </ul>
                        </div>
                      </div>

                      {/* Column 3: Gold/Tan Featured Card */}
                      <div className="mega-card gold-card">
                        <span className="mega-card-label">Featured Content</span>
                        <blockquote className="mega-testimonial-quote news-featured-title">
                          "Federal Court Strikes Down 75-Country Immigrant Visa Ban in Case Brought by Colombo &amp; Hurd and Coalition Partners"
                        </blockquote>
                        <a href="/#resources" className="mega-testimonial-link" onClick={closeAllDropdowns}>
                          <span>Read More</span>
                          <div className="mega-arrow-circle">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                              <line x1="7" y1="17" x2="17" y2="7"></line>
                              <polyline points="7 7 17 7 17 17"></polyline>
                            </svg>
                          </div>
                        </a>
                      </div>

                    </div>
                  </div>
                </div>
              </li>

              {/* About Us Link */}
              <li>
                <Link to="/about-us" className={`nav-link ${location.pathname.startsWith('/about') ? 'active' : ''}`} onClick={closeAllDropdowns}>
                  About Us
                </Link>
              </li>
            </ul>

            {/* Warm Beige Pill CTA Button */}
            <a href="#contact" className="btn-contact-pill">
              CONTACT US
            </a>
          </div>

        </nav>
      </div>
    </header>
  );
}