import React from 'react';
import { Link } from 'react-router-dom';
import { FaFacebook, FaInstagram, FaTiktok, FaEnvelope } from 'react-icons/fa';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer-section">
      <div className="footer-container">
        
        {/* Column 1: Logo, Intro & Social Icons */}
        <div className="footer-col brand-col">
          <div className="footer-brand">
            <img src="/flogo.png" alt="SUSIEXPERTS Logo" className="footer-logo-img" />
            <span className="footer-logo-text">SUSIEXPERTS</span>
          </div>
          <p className="footer-about">
            A dedicated team offering expert solutions in Content Writing, Software Development, Business Immigration, and Legal Services.
          </p>
          
          {/* Social Media Icons */}
          <div className="footer-socials">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
              <FaFacebook />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <FaInstagram />
            </a>
            <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer" aria-label="TikTok">
              <FaTiktok />
            </a>
          </div>
        </div>

        {/* Column 2: Quick Links */}
        <div className="footer-col">
          <h4>Quick Links</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about-us">About Us</Link></li>
            <li><Link to="/our-people">Our People</Link></li>
            <li><Link to="/case-studies">Case Studies</Link></li>
            <li><Link to="/news-and-resources">News &amp; Resources</Link></li>
          </ul>
        </div>

        {/* Column 3: Our Services */}
        <div className="footer-col">
          <h4>Our Services</h4>
          <ul>
            <li><Link to="/immigration/business-immigration-lawyers">Business Immigration Lawyers</Link></li>
            <li><Link to="/immigration/investor-visa-lawyers">Investor Visa Lawyers</Link></li>
            <li><Link to="/immigration/founders-startups">Founders &amp; Startups</Link></li>
            <li><Link to="/immigration/corporate-concierge">Corporate Concierge</Link></li>
            <li><Link to="/immigration/federal-immigration-litigation">Federal Litigation</Link></li>
          </ul>
        </div>

        {/* Column 4: Immigrant Visas */}
        <div className="footer-col">
          <h4>Immigrant Visas</h4>
          <ul>
            <li><Link to="/immigration/eb-1a-visa">EB-1A Visa</Link></li>
            <li><Link to="/immigration/eb-1b-visa">EB-1B Visa</Link></li>
            <li><Link to="/immigration/eb-2-niw-visa">EB-2 NIW Visa</Link></li>
            <li><Link to="/immigration/eb-5-visa">EB-5 Investor Visa</Link></li>
          </ul>
        </div>

        {/* Column 5: Non-Immigrant Visas */}
        <div className="footer-col">
          <h4>Non-Immigrant Visas</h4>
          <ul>
            <li><Link to="/immigration/o-1a-visa">O-1A Visa</Link></li>
            <li><Link to="/immigration/l-1a-l-1b-visa">L-1A / L-1B Visa</Link></li>
            <li><Link to="/immigration/e-1-visa">E-1 Treaty Trader</Link></li>
            <li><Link to="/immigration/e-2-visa">E-2 Treaty Investor</Link></li>
          </ul>
        </div>

        {/* Column 6: Legal Links */}
        <div className="footer-col">
          <h4>Legal Links</h4>
          <ul>
            <li><Link to="/privacy-policy">Privacy Policy</Link></li>
            <li><a href="#terms">Terms &amp; Conditions</a></li>
            <li><a href="#refund">Refund Policy</a></li>
            <li><a href="#guarantee">Approval Guarantee</a></li>
          </ul>
        </div>

        {/* Column 6: Contact & Global Offices */}
        <div className="footer-col contact-col">
          <h4>Get in Touch</h4>
          <div className="contact-col-wrapper">
            <p className="footer-contact-main">
              <span className="contact-icon-wrapper"><FaEnvelope /></span> 
              <a href="mailto:contact@susiexperts.us">contact@susiexperts.us</a>
            </p>

            <div className="offices-grid">
              <div className="office-item">
                <strong>USA:</strong> 30 N Gould St, Sheridan, WY (+1 771 222 2095)
              </div>
              <div className="office-item">
                <strong>Islamabad:</strong> VISTA, I-8 Markaz (+92 326 1112555)
              </div>
              <div className="office-item">
                <strong>Lahore:</strong> Yousaf Plaza, Khayaban-e-Jinnah Rd
              </div>
              <div className="office-item">
                <strong>China:</strong> Wan'an Rd, Hongkou, Shanghai
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Bottom Copyright Bar */}
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} SUSIEXPERTS. All rights reserved.</p>
      </div>
    </footer>
  );
}