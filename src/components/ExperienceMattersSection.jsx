import React from 'react';
import './ExperienceMattersSection.css';

const clientTypes = [
  'Established professionals who understand that strong credentials still require careful positioning',
  'Founders building and growing teams and companies in the U.S.',
  'Investors balancing regulatory and financial considerations',
  'Individuals seeking clear legal judgment and a defined path forward'
];

export default function ExperienceMattersSection() {
  return (
    <section className="experience-section" id="experience">
      <div className="experience-container">
        <h2 className="experience-title">Experience Matters When The Stakes Are High</h2>
        
        <p className="experience-intro">
          Immigration decisions carry real consequences. As regulatory criteria, policy guidance, and adjudication trends shift, how your case is prepared and presented plays a critical role in the outcome. We work with professionals, founders, and investors whose careers, companies, and families are shaped by these decisions. Our clients are often:
        </p>

        <ul className="experience-list">
          {clientTypes.map((item, idx) => (
            <li className="experience-list-item" key={idx}>
              <span className="experience-check-icon">
                <svg viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              </span>
              <span className="experience-item-text">{item}</span>
            </li>
          ))}
        </ul>

        <p className="experience-outro">
          Clients come to us to navigate the evolving legal landscape with clear guidance. We help you understand the effort, risks, and timing, with direct expert involvement for decisions that must not only meet eligibility requirements, but stand up to careful review.
        </p>
      </div>
    </section>
  );
}
