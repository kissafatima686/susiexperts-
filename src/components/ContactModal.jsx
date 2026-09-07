import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './ContactModal.css';

export default function ContactModal({ isOpen, onClose }) {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    visaType: 'Employment-Based Immigration',
    details: ''
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 2500);
  };

  return (
    <div className="contact-modal-overlay" onClick={onClose}>
      <div className="contact-modal-dialog" onClick={(e) => e.stopPropagation()}>
        
        {/* Close X Button */}
        <button className="contact-modal-close" onClick={onClose} aria-label="Close modal">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>

        {submitted ? (
          <div className="modal-success-message">
            <div className="success-icon-circle">✓</div>
            <h3>Thank You!</h3>
            <p>Your message has been sent successfully. Our legal team will reach out to you shortly.</p>
          </div>
        ) : (
          <div className="contact-modal-grid">
            
            {/* Left Column: Contact Us & Office Details */}
            <div className="modal-left-col">
              <h2 className="modal-title">Contact Us</h2>
              <p className="modal-lead-text">
                Have questions or ready to schedule a consultation? Get in touch today.
              </p>

              <div className="modal-office-info">
                <h4 className="office-location-name">ORLANDO OFFICE</h4>
                <p>Address: 301 E Pine St #450</p>
                <p>Orlando, FL 32801</p>
                <p>Phone: (407) 478-1111</p>
                <p>Hours: 9AM – 5:30PM</p>
              </div>
            </div>

            {/* Right Column: Form Fields */}
            <div className="modal-right-col">
              <form onSubmit={handleSubmit} className="contact-modal-form">
                
                {/* First Name & Last Name */}
                <div className="form-row-double">
                  <input
                    type="text"
                    required
                    placeholder="First Name*"
                    className="modal-input"
                    value={formData.firstName}
                    onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                  />
                  <input
                    type="text"
                    required
                    placeholder="Last Name*"
                    className="modal-input"
                    value={formData.lastName}
                    onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                  />
                </div>

                {/* Email */}
                <div className="form-row">
                  <input
                    type="email"
                    required
                    placeholder="Email*"
                    className="modal-input"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>

                {/* Phone */}
                <div className="form-row">
                  <input
                    type="tel"
                    required
                    placeholder="Phone*"
                    className="modal-input"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />
                </div>

                {/* Select Visa Type */}
                <div className="form-row">
                  <label className="modal-label">
                    What type of Visa or Immigration Assistance are you looking for? <span className="req-tag">(Required)</span>
                  </label>
                  <div className="select-wrapper">
                    <select
                      className="modal-select"
                      value={formData.visaType}
                      onChange={(e) => setFormData({ ...formData, visaType: e.target.value })}
                    >
                      <option value="Employment-Based Immigration">Employment-Based Immigration</option>
                      <option value="Investor Visas">Investor Visas</option>
                      <option value="Federal Immigration Litigation">Federal Immigration Litigation</option>
                      <option value="Other">Other</option>
                    </select>
                    <svg className="select-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                      <polyline points="6 9 12 15 18 9"></polyline>
                    </svg>
                  </div>
                </div>

                {/* Additional Information Textarea */}
                <div className="form-row">
                  <label className="modal-label">
                    Additional Information <span className="req-tag">(Required)</span>
                  </label>
                  <textarea
                    required
                    rows="4"
                    className="modal-textarea"
                    placeholder="Please provide details about the type of Visa or Immigration Assistance you are seeking, along with as much information as possible so we can best assist you."
                    value={formData.details}
                    onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                  ></textarea>
                </div>

                {/* Disclaimer Paragraph */}
                <p className="modal-disclaimer">
                  By submitting this form, I agree to receive marketing communications from Susi Visa Experts, including recurring promotional text messages at the mobile number I provide. Message frequency varies. Message and data rates may apply. Consent is not a condition of purchase. Reply STOP to unsubscribe or HELP for help at any time. Carriers are not liable for delayed or undelivered messages. We do not share your mobile number with third parties for their own marketing purposes. My information will be handled as outlined in the <Link to="/privacy-policy" className="disclaimer-link" onClick={onClose}>Privacy Policy</Link>.
                </p>

                {/* Turnstile Success Badge */}
                <div className="turnstile-badge">
                  <div className="badge-check">✓</div>
                  <span className="badge-text">Success!</span>
                  <div className="cloudflare-brand">
                    <span>CLOUDFLARE</span>
                    <span className="privacy-help">Privacy • Help</span>
                  </div>
                </div>

                {/* Submit Button */}
                <button type="submit" className="btn-modal-submit">
                  SEND MESSAGE
                </button>

              </form>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}
