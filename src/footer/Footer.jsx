import React from 'react';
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
            A dedicated team offering expert solutions in Content Writing, Software Development, Data Science, and IT services.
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
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About Us</a></li>
            <li><a href="#services">Our Services</a></li>
            <li><a href="#faqs">FAQ's</a></li>
          </ul>
        </div>

        {/* Column 3: Legal Links */}
        <div className="footer-col">
          <h4>Legal Links</h4>
          <ul>
            <li><a href="#privacy">Privacy Policy</a></li>
            <li><a href="#terms">Terms &amp; Conditions</a></li>
            <li><a href="#refund">Refund Policy</a></li>
            <li><a href="#guarantee">Approval Guarantee</a></li>
          </ul>
        </div>

        {/* Column 4: Contact & Global Offices */}
        <div className="footer-col contact-col">
          <h4>Get in Touch</h4>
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

      {/* Bottom Copyright Bar */}
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} SUSIEXPERTS. All rights reserved.</p>
      </div>
    </footer>
  );
}