import React, { useState, useEffect, useRef } from 'react';
import './WhyChooseSection.css';

const statsData = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="stat-svg">
        <circle cx="12" cy="12" r="10" />
        <line x1="2" y1="12" x2="22" y2="12" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
    ),
    number: '100+',
    label: 'Countries',
    desc: 'Experience working with clients around the world, bringing broader perspective to every case'
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="stat-svg">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <path d="M9 15l2 2 4-4" />
      </svg>
    ),
    number: '10,000+',
    label: 'Approvals',
    desc: 'Proven results across employment-based visas, self-sponsored green cards, investor pathways & complex immigration matters'
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="stat-svg">
        <circle cx="12" cy="8" r="7" />
        <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" />
      </svg>
    ),
    number: '20+',
    label: 'Years',
    desc: 'Guiding professionals, founders, and investors through evolving U.S. immigration standards'
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="stat-svg">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
    number: '450+',
    label: 'Team Members',
    desc: 'High-quality, consistent case preparation backed by a culture built on collaboration and shared expertise'
  }
];

const faqData = [
  {
    title: 'A Structured Process for High-Stakes Decisions',
    paragraphs: [
      'Working with SUSI Visa Experts means benefiting from a structured, strategic process designed to support you well beyond the initial filing. We help clients understand which options are available, how each path is likely to be reviewed, and what impact those decisions make professionally, personally, and financially. We approach each case with that long-term responsibility in mind.'
    ]
  },
  {
    title: 'Insight Built from Thousands of Cases',
    paragraphs: [
      'Most petitioners experience the immigration process through a single case: their own. We see patterns across thousands. By continuously analyzing how employment-based cases are reviewed and decided, our immigration specialists identify shifts in standards and evidentiary requirements early and apply those insights across the consultancy. This allows us to anticipate issues before they surface and guide clients deliberately with informed, up-to-date strategy. This approach, grounded in experience, results in stronger case preparation, clearer judgment, and steady guidance for every client.'
    ]
  },
  {
    title: 'Strategy Built Around Your Case, Not a One-Size-Fits-All Process',
    paragraphs: [
      'No two careers, accomplishments, or goals are exactly alike, and your immigration strategy should reflect that. Each case requires careful judgement in presenting complex work, unconventional careers, or international achievements so they are clearly understood within the framework of U.S. immigration law.',
      'This means doing a lot more than just assembling credentials. It means building records with context, structure, and foresight, and anticipating how evidence will be read, questioned, and weighed. Each step of case preparation is designed to ensure your experience, achievements, and future plans are presented in a way that aligns with how USCIS evaluates cases.'
    ]
  },
  {
    title: 'Specialists & Advisors Who Stay Involved and Accountable',
    paragraphs: [
      'Our clients work directly with dedicated specialists and advisors who know their case and remain involved as it develops. You have direct access to your case team and can get answers when you need them, so you’re not left guessing or navigating important decisions on your own.',
      'We explain decisions with context, answer your questions clearly, and guide you through each step. As your case progresses, we refine strategy and adapt our guidance based on timing, new information, and the adjudication trends we continuously track. That level of consistency, continuity, and accountability is especially important in a system where standards continue to evolve, so you always know where your case stands and what comes next.'
    ]
  }
];

export default function WhyChooseSection() {
  const [openIndex, setOpenIndex] = useState(0); // First item open by default
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  const toggleFaq = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className={`why-section ${isVisible ? 'in-view' : ''}`} id="why-us" ref={sectionRef}>
      <div className="why-container">
        
        {/* Top Header with Cursive 'Why' Watermark */}
        <div className="why-header-wrapper">
          <span className="why-cursive-bg">Why</span>
          <h2 className="why-main-title">SUSI Visa Experts</h2>
        </div>

        {/* 4 Stats Metric Columns */}
        <div className="why-stats-grid">
          {statsData.map((item, idx) => (
            <div className={`why-stat-column card-delay-${idx + 1}`} key={idx}>
              <div className="why-stat-icon-wrap">{item.icon}</div>
              <div className="why-stat-number">{item.number}</div>
              <div className="why-stat-label">{item.label}</div>
              <p className="why-stat-description">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* FAQ Accordion Section: How We Approach Cases */}
        <div className="why-approach-wrapper">
          <h3 className="why-approach-heading">How We Approach Cases</h3>

          <div className="why-faq-list">
            {faqData.map((faq, index) => {
              const isOpen = openIndex === index;
              return (
                <div 
                  className={`why-faq-item ${isOpen ? 'active' : ''}`} 
                  key={index}
                >
                  <button 
                    className="why-faq-header"
                    onClick={() => toggleFaq(index)}
                    aria-expanded={isOpen}
                  >
                    <span className="why-faq-title">{faq.title}</span>
                    <span className="why-faq-icon-btn">
                      <svg 
                        className={`faq-arrow-svg ${isOpen ? 'rotated' : ''}`} 
                        viewBox="0 0 24 24" 
                        fill="none" 
                        stroke="currentColor" 
                        strokeWidth="2" 
                        strokeLinecap="round" 
                        strokeLinejoin="round"
                      >
                        <polyline points="6 9 12 15 18 9"></polyline>
                      </svg>
                    </span>
                  </button>

                  <div className={`why-faq-collapse ${isOpen ? 'open' : ''}`}>
                    <div className="why-faq-content-inner">
                      {faq.paragraphs.map((p, pIdx) => (
                        <p key={pIdx} className="why-faq-paragraph">{p}</p>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
