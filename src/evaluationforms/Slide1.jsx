import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Slide1.css';

export default function Slide1({ isOpen = true, onClose, isPage = false }) {
  const [currentStep, setCurrentStep] = useState(1);
  const [answers, setAnswers] = useState({
    education: "",
    countryOfBirth: "Brazil",
    currentlyInUS: "",
    currentCountryLiving: "Pakistan",
    occupationalCategory: "",
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    notes: ""
  });
  const [errorMsg, setErrorMsg] = useState("");
  const [phoneCountry, setPhoneCountry] = useState("🇵🇰");
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Close on Escape key press if modal & Ctrl+Enter submit
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && onClose) {
        onClose();
      }
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        if (currentStep === 6) {
          setIsSubmitted(true);
        }
      }
    };
    if (isOpen && !isPage) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = 'auto';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, isPage, onClose, currentStep]);

  if (!isPage && !isOpen) return null;

  const totalSteps = 6;

  const countriesList = [
    "Brazil",
    "Pakistan",
    "United States",
    "India",
    "China",
    "Mexico",
    "Colombia",
    "United Kingdom",
    "Canada",
    "Germany",
    "France",
    "Italy",
    "Spain",
    "Argentina",
    "Australia",
    "Chile",
    "Venezuela",
    "Nigeria",
    "Egypt",
    "South Korea",
    "Japan",
    "Philippines",
    "Vietnam",
    "Turkey",
    "South Africa",
    "Ukraine",
    "Poland",
    "Israel",
    "Saudi Arabia",
    "United Arab Emirates",
    "Other Country"
  ];

  const questions = [
    {
      id: 1,
      type: "options",
      title: "What is the highest level of education you obtained?*",
      key: "education",
      options: [
        { label: "High school", value: "High school", key: "A" },
        { label: "Technical school", value: "Technical school", key: "B" },
        { label: "University Degree / Bachelor's Degree", value: "University Degree / Bachelor's Degree", key: "C" },
        { label: "Master's Degree", value: "Master's Degree", key: "D" },
        { label: "Degree higher than Master's", value: "Degree higher than Master's", key: "E" }
      ]
    },
    {
      id: 2,
      type: "select",
      title: "Please indicate your country of birth:*",
      key: "countryOfBirth",
      options: countriesList
    },
    {
      id: 3,
      type: "options",
      title: "Are you currently in the United States?*",
      key: "currentlyInUS",
      options: [
        { label: "Yes", value: "Yes", key: "Y" },
        { label: "No", value: "No", key: "N" }
      ]
    },
    {
      id: 4,
      type: "select",
      title: "Please indicate in which country you are currently living:*",
      key: "currentCountryLiving",
      options: countriesList
    },
    {
      id: 5,
      type: "options",
      title: "Please select the option that corresponds to the occupational category that best describes your current field of work*",
      key: "occupationalCategory",
      options: [
        { label: "Healthcare and Medical Professions", value: "Healthcare and Medical Professions", key: "A" },
        { label: "Life and Physical Sciences", value: "Life and Physical Sciences", key: "B" },
        { label: "Engineering", value: "Engineering", key: "C" },
        { label: "Education and Academic Research", value: "Education and Academic Research", key: "D" },
        { label: "Information Technology and Computer Sciences", value: "Information Technology and Computer Sciences", key: "E" },
        { label: "Business, Entrepreneurship, and Economics", value: "Business, Entrepreneurship, and Economics", key: "F" },
        { label: "Arts, Design, Entertainment, and Media", value: "Arts, Design, Entertainment, and Media", key: "G" },
        { label: "Legal, Policy, and Governance", value: "Legal, Policy, and Governance", key: "H" },
        { label: "Industry, Manufacturing, and Production", value: "Industry, Manufacturing, and Production", key: "I" },
        { label: "Agriculture, Food Science, and Environmental Conservation", value: "Agriculture, Food Science, and Environmental Conservation", key: "J" },
        { label: "Public Service, Social Work, and Non-Profit", value: "Public Service, Social Work, and Non-Profit", key: "K" },
        { label: "Construction, Architecture, and Urban Planning", value: "Construction, Architecture, and Urban Planning", key: "L" },
        { label: "Other", value: "Other", key: "M" }
      ]
    }
  ];

  const currentQ = questions[currentStep - 1];
  const isCurrentAnswered = currentQ ? (answers[currentQ.key] && answers[currentQ.key].trim() !== '') : true;

  const handleSelectOption = (key, val) => {
    setErrorMsg("");
    setAnswers(prev => ({ ...prev, [key]: val }));
    setTimeout(() => {
      if (currentStep < totalSteps) {
        setCurrentStep(prev => prev + 1);
      }
    }, 280);
  };

  const handleNext = () => {
    if (currentStep <= questions.length) {
      const q = questions[currentStep - 1];
      const val = answers[q?.key];
      if (!val || val.trim() === '') {
        setErrorMsg("Please select an option to continue.");
        return;
      }
    }
    setErrorMsg("");
    if (currentStep < totalSteps) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const handlePrev = () => {
    setErrorMsg("");
    if (currentStep > 1) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  const progressPercent = Math.round((currentStep / totalSteps) * 100);

  if (isSubmitted) {
    return (
      <div className={`eval-wrapper eval-thanks-wrapper ${isPage ? 'eval-page-mode' : 'eval-modal-mode'}`}>
        {!isPage && <div className="eval-backdrop" onClick={onClose}></div>}
        
        <div className="eval-thanks-container">
          {!isPage && onClose && (
            <button className="eval-thanks-close-btn" onClick={onClose} aria-label="Close">
              ✕
            </button>
          )}

          <div className="eval-thanks-content">
            <h1 className="eval-thanks-h1">Thank you!</h1>
            <p className="eval-thanks-sub">
              We will evaluate your responses as soon as possible and get back to you!
            </p>

            <div className="eval-thanks-img-wrapper">
              <img 
                src="/our-people-team.jpg" 
                alt="Susi Visa Experts Legal Team" 
                className="eval-thanks-team-img" 
              />
            </div>

            <div className="eval-thanks-brand">
              <svg className="eval-thanks-logo-icon" viewBox="0 0 40 40" fill="none">
                <circle cx="20" cy="20" r="18" stroke="#041E42" strokeWidth="2.5" />
                <path d="M14 12V28M26 12V28M14 20H26" stroke="#041E42" strokeWidth="2.5" strokeLinecap="round" />
              </svg>
              <span className="eval-thanks-brand-name">Susi Visa Experts</span>
            </div>

            <footer className="eval-thanks-footer">
              <p>Copyright 2025. All Right Reserved SUSI VISA EXPERTS, PL</p>
              <p>Susi Visa Experts, PL</p>
              <p>Address: 301 E. Pine St., Suite 450</p>
              <p>Orlando, Florida 32801</p>
              <Link to="/privacy-policy" className="eval-thanks-privacy" onClick={onClose}>Privacy Policy</Link>
            </footer>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`eval-wrapper ${isPage ? 'eval-page-mode' : 'eval-modal-mode'}`}>
      {/* Background overlay click to close if modal */}
      {!isPage && <div className="eval-backdrop" onClick={onClose}></div>}

      <div className="eval-container">
        
        {/* Header Bar */}
        <header className="eval-header">
          <div className="eval-brand">
            <svg className="eval-logo-icon" viewBox="0 0 40 40" fill="none">
              <circle cx="20" cy="20" r="18" stroke="#FFFFFF" strokeWidth="2.5" />
              <path d="M14 12V28M26 12V28M14 20H26" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
            </svg>
            <span className="eval-brand-name">Susi Visa Experts</span>
          </div>

          {!isPage && onClose && (
            <button className="eval-close-btn" onClick={onClose} aria-label="Close Evaluation Form">
              ✕
            </button>
          )}
        </header>

        {/* Main Form Center Area */}
        <main className="eval-body">
          <div className="eval-card">
            
            {/* Top Progress Bar */}
            <div className="eval-progress-bar-track">
              <div 
                className="eval-progress-bar-fill" 
                style={{ width: `${progressPercent}%` }}
              ></div>
            </div>

            {currentStep <= 5 ? (
              <div className="eval-question-view">
                {/* Question Badge & Title */}
                <div className="eval-question-header">
                  <span className="eval-q-badge">{currentQ.id}</span>
                  <h2 className="eval-q-title">{currentQ.title}</h2>
                </div>

                {/* Options List OR Select Underline Dropdown */}
                {currentQ.type === 'select' ? (
                  <div className="eval-select-container">
                    <div className="eval-select-wrapper">
                      <select
                        value={answers[currentQ.key] || ''}
                        onChange={(e) => {
                          handleSelectOption(currentQ.key, e.target.value);
                        }}
                        className="eval-underline-select"
                      >
                        <option value="" disabled>Select country</option>
                        {currentQ.options.map((country) => (
                          <option key={country} value={country} className="eval-select-option">
                            {country}
                          </option>
                        ))}
                      </select>
                      <svg className="eval-select-chevron" viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2.5" fill="none">
                        <polyline points="6 9 12 15 18 9"></polyline>
                      </svg>
                    </div>
                  </div>
                ) : (
                  <div className="eval-options-list">
                    {currentQ.options.map((opt) => {
                      const isSelected = answers[currentQ.key] === opt.value;
                      return (
                        <button
                          key={opt.key}
                          type="button"
                          className={`eval-option-btn ${isSelected ? 'selected' : ''}`}
                          onClick={() => handleSelectOption(currentQ.key, opt.value)}
                        >
                          <span className="eval-opt-key">{opt.key}</span>
                          <span className="eval-opt-label">{opt.label}</span>
                          {isSelected && <span className="eval-check-mark">✓</span>}
                        </button>
                      );
                    })}
                  </div>
                )}

                {errorMsg && (
                  <div className="eval-error-msg">
                    ⚠️ {errorMsg}
                  </div>
                )}

                {/* Footer Controls inside Card */}
                <div className="eval-card-footer">
                  <div className="eval-left-controls">
                    <button 
                      type="button" 
                      className={`eval-ok-btn ${!isCurrentAnswered ? 'disabled' : ''}`}
                      onClick={handleNext}
                      disabled={!isCurrentAnswered}
                    >
                      OK <span className="eval-ok-check">✓</span>
                    </button>
                  </div>

                  <div className="eval-nav-arrows">
                    <button 
                      type="button" 
                      className="eval-arrow-btn" 
                      onClick={handlePrev}
                      disabled={currentStep === 1}
                      title="Backward (Previous Question)"
                      aria-label="Backward"
                    >
                      <svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" strokeWidth="3" fill="none">
                        <path d="M18 15l-6-6-6 6" />
                      </svg>
                    </button>
                    <button 
                      type="button" 
                      className="eval-arrow-btn" 
                      onClick={handleNext}
                      disabled={!isCurrentAnswered}
                      title="Forward (Next Question)"
                      aria-label="Forward"
                    >
                      <svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" strokeWidth="3" fill="none">
                        <path d="M6 9l6 6 6-6" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              /* Step 6: Your Information Form matching screenshot */
              <div className="eval-contact-view">
                <div className="eval-question-header">
                  <span className="eval-q-badge">6</span>
                  <h2 className="eval-q-title">Your Information:*</h2>
                </div>

                <form onSubmit={handleSubmit} className="eval-info-form">
                  <div className="eval-info-field">
                    <label className="eval-info-label">First name*</label>
                    <input 
                      type="text" 
                      required 
                      placeholder="Jane"
                      value={answers.firstName}
                      onChange={(e) => setAnswers({ ...answers, firstName: e.target.value })}
                      className="eval-underline-input"
                    />
                  </div>

                  <div className="eval-info-field">
                    <label className="eval-info-label">Last name*</label>
                    <input 
                      type="text" 
                      required 
                      placeholder="Smith"
                      value={answers.lastName}
                      onChange={(e) => setAnswers({ ...answers, lastName: e.target.value })}
                      className="eval-underline-input"
                    />
                  </div>

                  <div className="eval-info-field">
                    <label className="eval-info-label">Phone number*</label>
                    <div className="eval-phone-group">
                      <div className="eval-flag-select-wrapper">
                        <select 
                          value={phoneCountry}
                          onChange={(e) => setPhoneCountry(e.target.value)}
                          className="eval-flag-select"
                        >
                          <option value="🇵🇰">🇵🇰</option>
                          <option value="🇺🇸">🇺🇸</option>
                          <option value="🇧🇷">🇧🇷</option>
                          <option value="🇬🇧">🇬🇧</option>
                          <option value="🇨🇦">🇨🇦</option>
                          <option value="🇮🇳">🇮🇳</option>
                          <option value="🇦🇪">🇦🇪</option>
                          <option value="🇸🇦">🇸🇦</option>
                          <option value="🇩🇪">🇩🇪</option>
                          <option value="🇫🇷">🇫🇷</option>
                        </select>
                        <svg viewBox="0 0 24 24" width="12" height="12" stroke="currentColor" strokeWidth="2.5" fill="none">
                          <polyline points="6 9 12 15 18 9"></polyline>
                        </svg>
                      </div>
                      <input 
                        type="tel" 
                        required 
                        placeholder="0342 5005417"
                        value={answers.phone}
                        onChange={(e) => setAnswers({ ...answers, phone: e.target.value })}
                        className="eval-underline-input eval-phone-input"
                      />
                    </div>
                  </div>

                  <div className="eval-info-field">
                    <label className="eval-info-label">Email*</label>
                    <input 
                      type="email" 
                      required 
                      placeholder="name@example.com"
                      value={answers.email}
                      onChange={(e) => setAnswers({ ...answers, email: e.target.value })}
                      className="eval-underline-input"
                    />
                  </div>

                  <div className="eval-card-footer">
                    <div className="eval-left-controls eval-submit-controls">
                      <button type="submit" className="eval-ok-btn eval-submit-btn">
                        Submit
                      </button>
                      <span className="eval-ctrl-enter-hint">press <strong>Ctrl + Enter ↵</strong></span>
                    </div>

                    <div className="eval-nav-arrows">
                      <button 
                        type="button" 
                        className="eval-arrow-btn eval-arrow-active" 
                        onClick={handlePrev}
                        title="Backward (Previous Question)"
                        aria-label="Backward"
                      >
                        <svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" strokeWidth="3" fill="none">
                          <path d="M18 15l-6-6-6 6" />
                        </svg>
                      </button>
                      <button 
                        type="submit" 
                        className="eval-arrow-btn eval-arrow-active" 
                        title="Submit Form"
                        aria-label="Submit Form"
                      >
                        <svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" strokeWidth="3" fill="none">
                          <path d="M6 9l6 6 6-6" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            )}

          </div>
        </main>

        {/* Global Page Footer */}
        <footer className="eval-footer">
          <div className="eval-footer-left">
            <p>© 2025 All rights reserved</p>
            <p className="eval-footer-bold">SUSI VISA EXPERTS, PL</p>
          </div>

          <div className="eval-footer-center">
            <p>
              By submitting, you agree to receive automated messages, SMS and WhatsApp. To cancel reply STOP or contact Susi Visa Experts.
            </p>
            <p>
              For further details, visit our <Link to="/privacy-policy" className="eval-privacy-link" onClick={onClose}>Privacy Policy</Link>.
            </p>
          </div>

          <div className="eval-footer-right">
            <p>301 E. Pine St., Suite 450</p>
            <p>Orlando, Florida 32801</p>
          </div>
        </footer>

      </div>
    </div>
  );
}
