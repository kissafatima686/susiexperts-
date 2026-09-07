import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [newsMegaOpen, setNewsMegaOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [mobileNewsOpen, setMobileNewsOpen] = useState(false);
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

  // Whenever the URL route changes, close all mega dropdowns and mobile menu immediately
  useEffect(() => {
    closeAllDropdowns();
  }, [location.pathname]);

  const closeAllDropdowns = () => {
    if (megaTimerRef.current) clearTimeout(megaTimerRef.current);
    if (newsMegaTimerRef.current) clearTimeout(newsMegaTimerRef.current);
    setMegaOpen(false);
    setNewsMegaOpen(false);
    setMobileMenuOpen(false);
    setMobileServicesOpen(false);
    setMobileNewsOpen(false);
  };

  const handleLinkClick = () => {
    closeAllDropdowns();
    window.scrollTo({ top: 0, behavior: 'instant' });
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
    }, 150);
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
    }, 150);
  };

  // Determine if current page top has dark background hero
  const isDarkHeroPage = location.pathname === '/' || 
                         location.pathname.startsWith('/our-people/') || 
                         location.pathname.startsWith('/immigration/') ||
                         location.pathname.startsWith('/about') ||
                         location.pathname.startsWith('/news/');

  return (
    <header className={`navbar-header ${scrolled ? 'scrolled' : ''} ${isDarkHeroPage ? 'theme-dark-top' : 'theme-light-top'} ${megaOpen || newsMegaOpen ? 'mega-hovered' : ''} ${mobileMenuOpen ? 'mobile-menu-active' : ''}`}>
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
          <Link to="/" className="navbar-brand" onClick={handleLinkClick}>
            <img src="/logo.png" alt="Visa Experts Logo" className="brand-logo-img" />
            <span className="brand-title">VISA EXPERTS</span>
          </Link>

          {/* Navigation Menu & Action Button on Right (Desktop) */}
          <div className="navbar-right-section">
            <ul className="nav-links-menu">
              <li>
                <Link to="/our-people" className={`nav-link ${location.pathname.startsWith('/our-people') ? 'active' : ''}`} onClick={handleLinkClick}>
                  Our People
                </Link>
              </li>

              {/* Immigration Services Mega Dropdown */}
              <li 
                className={`nav-dropdown mega-dropdown ${megaOpen ? 'is-open' : ''}`}
                onMouseEnter={handleMegaEnter}
                onMouseLeave={handleMegaLeave}
              >
                <Link to="/immigration/business-immigration-lawyers" className={`nav-link nav-link-mega ${location.pathname.startsWith('/immigration') || megaOpen ? 'active' : ''}`} onClick={handleLinkClick}>
                  Immigration Services
                  <svg className="chevron-arrow" viewBox="0 0 10 6" fill="none" stroke="currentColor">
                    <path d="M1 1L5 5L9 1" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </Link>

                {/* Full-width Dark Navy Dropdown Area */}
                <div className="mega-menu-dropdown">
                  <div className="mega-menu-white-box">
                    <div className="mega-menu-inner">
                      
                      {/* Column 1: Deep Navy Left Card */}
                      <div className="mega-card navy-card">
                        <h4 className="mega-card-title">Immigration Services</h4>
                        <ul className="mega-menu-list">
                          <li><Link to="/immigration/business-immigration-lawyers" onClick={handleLinkClick}>Business Immigration Lawyers</Link></li>
                          <li><Link to="/immigration/investor-visa-lawyers" onClick={handleLinkClick}>Investor Visa Lawyers</Link></li>
                          <li><Link to="/immigration/founders-startups" onClick={handleLinkClick}>Immigration for Founders &amp; Startups</Link></li>
                          <li><Link to="/immigration/corporate-concierge" onClick={handleLinkClick}>Corporate Concierge Immigration Services</Link></li>
                          <li><Link to="/immigration/federal-immigration-litigation" onClick={handleLinkClick}>Federal Immigration Litigation</Link></li>
                        </ul>
                      </div>

                      {/* Column 2: Warm Beige Center Card */}
                      <div className="mega-card beige-card">
                        <div className="mega-subcol">
                          <h4 className="mega-card-subtitle">Permanent Residence (Green Card) Visas</h4>
                          <ul className="mega-menu-list dark-text">
                            <li><Link to="/immigration/eb-1a-visa" onClick={handleLinkClick}>EB-1A Visa</Link></li>
                            <li><Link to="/immigration/eb-1b-visa" onClick={handleLinkClick}>EB-1B Visa</Link></li>
                            <li><Link to="/immigration/eb-2-niw-visa" onClick={handleLinkClick}>EB-2 NIW Visa</Link></li>
                            <li><Link to="/immigration/eb-5-visa" onClick={handleLinkClick}>EB-5 Visa</Link></li>
                          </ul>
                        </div>

                        <div className="mega-subcol">
                          <h4 className="mega-card-subtitle">Non-Immigrant Visas</h4>
                          <ul className="mega-menu-list dark-text">
                            <li><Link to="/immigration/o-1a-visa" onClick={handleLinkClick}>O-1 Visas</Link></li>
                            <li><Link to="/immigration/l-1a-l-1b-visa" onClick={handleLinkClick}>L-1 Visas (L-1A &amp; L-1B)</Link></li>
                            <li><Link to="/immigration/e-1-visa" onClick={handleLinkClick}>E-1 Visa</Link></li>
                            <li><Link to="/immigration/e-2-visa" onClick={handleLinkClick}>E-2 Visa</Link></li>
                          </ul>
                        </div>
                      </div>

                      {/* Column 3: Gold/Tan Testimonial Card */}
                      <div className="mega-card gold-card">
                        <blockquote className="mega-testimonial-quote">
                          "I highly recommend Susi Visa Experts. Their team is not only professional but also incredibly dedicated to their clients."
                        </blockquote>
                        <Link to="/case-studies" className="mega-testimonial-link" onClick={handleLinkClick}>
                          <span>Read More Testimonials</span>
                          <div className="mega-arrow-circle">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                              <line x1="7" y1="17" x2="17" y2="7"></line>
                              <polyline points="7 7 17 7 17 17"></polyline>
                            </svg>
                          </div>
                        </Link>
                      </div>

                    </div>
                  </div>
                </div>
              </li>

              {/* Case Studies Link */}
              <li>
                <Link to="/case-studies" className={`nav-link ${location.pathname.startsWith('/case-studies') || location.pathname.startsWith('/cases') ? 'active' : ''}`} onClick={handleLinkClick}>
                  Case Studies
                </Link>
              </li>

              {/* News & Resources Mega Dropdown */}
              <li 
                className={`nav-dropdown mega-dropdown ${newsMegaOpen ? 'is-open' : ''}`}
                onMouseEnter={handleNewsEnter}
                onMouseLeave={handleNewsLeave}
              >
                <Link to="/resources" className={`nav-link nav-link-mega ${location.pathname.startsWith('/resources') || location.pathname.startsWith('/news') || newsMegaOpen ? 'active' : ''}`} onClick={handleLinkClick}>
                  News &amp; Resources
                  <svg className="chevron-arrow" viewBox="0 0 10 6" fill="none" stroke="currentColor">
                    <path d="M1 1L5 5L9 1" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </Link>

                {/* Full-width Dark Navy Dropdown Area */}
                <div className="mega-menu-dropdown">
                  <div className="mega-menu-white-box">
                    <div className="mega-menu-inner">
                      
                      {/* Column 1: Deep Navy Left Card - Complete Visa Guides */}
                      <div className="mega-card navy-card">
                        <h4 className="mega-card-title">Complete Visa Guides</h4>
                        <ul className="mega-menu-list">
                          <li><Link to="/immigration/eb-1a-visa" onClick={handleLinkClick}>EB-1A Complete Guide</Link></li>
                          <li><Link to="/immigration/eb-2-niw-visa" onClick={handleLinkClick}>EB-2 NIW Complete Guide</Link></li>
                          <li><Link to="/immigration/o-1a-visa" onClick={handleLinkClick}>O-1 Visa Complete Guide</Link></li>
                          <li><Link to="/immigration/eb-5-visa" onClick={handleLinkClick}>EB-5 Visa Complete Guide</Link></li>
                          <li><Link to="/immigration/e-2-visa" onClick={handleLinkClick}>E-2 Visa Complete Guide</Link></li>
                        </ul>
                      </div>

                      {/* Column 2: Warm Beige Center Card - Popular Resources & Immigration News */}
                      <div className="mega-card beige-card">
                        <div className="mega-subcol">
                          <h4 className="mega-card-subtitle">Popular Resources</h4>
                          <ul className="mega-menu-list dark-text">
                            <li><Link to="/case-studies" onClick={handleLinkClick}>What to Expect: EB-1A Processing Times</Link></li>
                            <li><Link to="/case-studies" onClick={handleLinkClick}>EB-2 NIW Processing Times</Link></li>
                            <li><Link to="/case-studies" onClick={handleLinkClick}>How to Find a Sponsor for Your O-1 Visa</Link></li>
                            <li><Link to="/case-studies" onClick={handleLinkClick}>Innovative EB-5 Loan Models</Link></li>
                          </ul>
                        </div>

                        <div className="mega-subcol">
                          <h4 className="mega-card-subtitle">Immigration News</h4>
                          <ul className="mega-menu-list dark-text">
                            <li><Link to="/case-studies" onClick={handleLinkClick}>What USCIS Looks for in EB-2 NIW Petitions</Link></li>
                            <li><Link to="/case-studies" onClick={handleLinkClick}>How to Read the Visa Bulletin</Link></li>
                          </ul>
                        </div>
                      </div>

                      {/* Column 3: Gold/Tan Featured Card */}
                      <div className="mega-card gold-card">
                        <span className="mega-card-label">Featured Content</span>
                        <blockquote className="mega-testimonial-quote news-featured-title">
                          "Federal Court Strikes Down 75-Country Immigrant Visa Ban in Case Brought by Immigration Experts"
                        </blockquote>
                        <Link to="/case-studies" className="mega-testimonial-link" onClick={handleLinkClick}>
                          <span>Read More</span>
                          <div className="mega-arrow-circle">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                              <line x1="7" y1="17" x2="17" y2="7"></line>
                              <polyline points="7 7 17 7 17 17"></polyline>
                            </svg>
                          </div>
                        </Link>
                      </div>

                    </div>
                  </div>
                </div>
              </li>

              {/* About Us Link */}
              <li>
                <Link to="/about-us" className={`nav-link ${location.pathname.startsWith('/about') ? 'active' : ''}`} onClick={handleLinkClick}>
                  About Us
                </Link>
              </li>
            </ul>

            {/* Warm Beige Pill CTA Button */}
            <a href="#contact" className="btn-contact-pill">
              CONTACT US
            </a>
          </div>

          {/* Mobile Hamburger Toggle Button - 3 horizontal lines */}
          <button 
            className={`mobile-menu-toggle ${mobileMenuOpen ? 'is-active' : ''}`}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
          >
            <span className="hamburger-bar"></span>
            <span className="hamburger-bar"></span>
            <span className="hamburger-bar"></span>
          </button>

        </nav>
      </div>

      {/* Mobile Navigation Drawer Dropdown */}
      <div className={`mobile-nav-drawer ${mobileMenuOpen ? 'is-open' : ''}`}>
        <div className="mobile-nav-content">
          <ul className="mobile-nav-list">
            <li>
              <Link to="/our-people" className="mobile-nav-item" onClick={handleLinkClick}>
                Our People
              </Link>
            </li>

            <li className="mobile-dropdown-group">
              <div 
                className="mobile-nav-item mobile-nav-accordion-header"
                onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
              >
                <span>Immigration Services</span>
                <span className={`accordion-chevron ${mobileServicesOpen ? 'open' : ''}`}>▾</span>
              </div>
              {mobileServicesOpen && (
                <ul className="mobile-subnav-list">
                  <li><Link to="/immigration/business-immigration-lawyers" onClick={handleLinkClick}>Business Immigration Lawyers</Link></li>
                  <li><Link to="/immigration/investor-visa-lawyers" onClick={handleLinkClick}>Investor Visa Lawyers</Link></li>
                  <li><Link to="/immigration/founders-startups" onClick={handleLinkClick}>Founders &amp; Startups</Link></li>
                  <li><Link to="/immigration/corporate-concierge" onClick={handleLinkClick}>Corporate Concierge</Link></li>
                  <li><Link to="/immigration/federal-immigration-litigation" onClick={handleLinkClick}>Federal Litigation</Link></li>
                  <li><Link to="/immigration/eb-1a-visa" onClick={handleLinkClick}>EB-1A Visa</Link></li>
                  <li><Link to="/immigration/eb-2-niw-visa" onClick={handleLinkClick}>EB-2 NIW Visa</Link></li>
                  <li><Link to="/immigration/e-2-visa" onClick={handleLinkClick}>E-2 Visa</Link></li>
                </ul>
              )}
            </li>

            <li>
              <Link to="/case-studies" className="mobile-nav-item" onClick={handleLinkClick}>
                Case Studies
              </Link>
            </li>

            <li className="mobile-dropdown-group">
              <div 
                className="mobile-nav-item mobile-nav-accordion-header"
                onClick={() => setMobileNewsOpen(!mobileNewsOpen)}
              >
                <span>News &amp; Resources</span>
                <span className={`accordion-chevron ${mobileNewsOpen ? 'open' : ''}`}>▾</span>
              </div>
              {mobileNewsOpen && (
                <ul className="mobile-subnav-list">
                  <li><Link to="/resources" onClick={handleLinkClick}>All News &amp; Articles</Link></li>
                  <li><Link to="/immigration/eb-1a-visa" onClick={handleLinkClick}>EB-1A Complete Guide</Link></li>
                  <li><Link to="/immigration/eb-2-niw-visa" onClick={handleLinkClick}>EB-2 NIW Complete Guide</Link></li>
                </ul>
              )}
            </li>

            <li>
              <Link to="/about-us" className="mobile-nav-item" onClick={handleLinkClick}>
                About Us
              </Link>
            </li>
          </ul>

          {/* CONTACT US Action Button inside Mobile Drawer */}
          <div className="mobile-drawer-cta-wrap">
            <a href="#contact" className="btn-contact-pill mobile-contact-btn" onClick={handleLinkClick}>
              CONTACT US
            </a>
          </div>

          {/* Top Utility Links at Bottom of Drawer */}
          <div className="mobile-utility-bar">
            <a href="#payment" className="mobile-utility-link" onClick={handleLinkClick}>Make a Payment</a>
            <div className="mobile-lang-row">
              <span className="mobile-lang-item">🇪🇸 Español</span>
              <span className="mobile-lang-item">🇧🇷 Português</span>
            </div>
          </div>

        </div>
      </div>
    </header>
  );
}