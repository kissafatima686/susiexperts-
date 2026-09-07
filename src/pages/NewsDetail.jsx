import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import BottomCtaBanner from '../components/BottomCtaBanner';
import { newsArticlesPage1, newsArticlesPage2 } from './NewsResources';
import './NewsDetail.css';

const allNewsArticles = [...newsArticlesPage1, ...newsArticlesPage2];

const articlesDatabase = {
  'september-2026-visa-bulletin': {
    title: 'September 2026 Visa Bulletin: EB-2 Holds Current as the Fiscal Year Ends',
    date: 'August 24, 2026',
    readTime: '4 min read',
    author: {
      name: 'Bryan Hidalgo',
      avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=200&q=80'
    },
    heroImage: 'https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=1200&q=80',
    introParagraphs: [
      'The September 2026 Visa Bulletin keeps most employment-based categories steady, with EB-2 remaining Current on the Final Action Dates chart for all countries, except India and China. United States Citizenship and Immigration Services (USCIS) has again designated the Final Action Dates chart as September\'s operative chart for employment-based adjustment of status filings.',
      'For eligible Rest of World applicants with an approved or pending Form I-140, the green card filing window that opened earlier in the year remains open. Green cards can be approved during this window, though processing timelines still vary case by case.',
      'September is also the final month of fiscal year 2026, which ends on September 30. The dates held steady, but the Department of State again warns that EB-2, EB-1 India, and the EB-5 Unreserved category could move backward or become unavailable before the fiscal year ends if annual limits are reached. A Current date shows availability today, but it does not guarantee that a category will still have visa numbers on September 30.'
    ],
    sections: [
      {
        id: 'september-2026-final-action-dates',
        title: 'September 2026 Employment-Based Final Action Dates',
        content: [
          {
            type: 'paragraph',
            text: 'The table below shows the Final Action Dates for the employment-based preference categories in September 2026. The Final Action Date is the cutoff that controls when a green card can actually be approved or an immigrant visa issued.'
          },
          {
            type: 'paragraph',
            text: 'A priority date is the date that fixes an applicant\'s place in line, usually set when the underlying petition was filed. Under this bulletin, EB-2 works as a single second-preference category for priority date purposes, covering both EB-2 PERM and EB-2 National Interest Waiver (NIW) cases.'
          },
          {
            type: 'table',
            columns: ['Category', 'All (Rest of World and Mexico)', 'China', 'India', 'Philippines'],
            rows: [
              ['1st (EB-1)', 'C', '08NOV22', '01FEB22', 'C'],
              ['2nd (EB-2)', 'C', '01MAR20', '15APR12', 'C'],
              ['3rd (EB-3)', 'C', '01SEP20', '22OCT12', 'C'],
              ['Other Workers', '08MAY21', '01JAN17', '22OCT12', '08MAY21'],
              ['4th (Religious)', 'C', 'C', 'C', 'C'],
              ['5th Unreserved (C5, T5, I5, R5)', 'C', '15DEC15', '01DEC20', 'C']
            ]
          }
        ]
      },
      {
        id: 'eb2-is-current-inside-us',
        title: 'EB-2 Is Current: What It Means If You Are Inside the U.S.',
        content: [
          {
            type: 'paragraph',
            text: 'For applicants residing in the United States under valid nonimmigrant status (such as H-1B, L-1, O-1, or F-1 OPT), an EB-2 priority date being "Current" unlocks the ability to file Form I-485 for Adjustment of Status immediately.'
          },
          {
            type: 'paragraph',
            text: 'Concurrent filing of Form I-140 and Form I-485 is permitted when the priority date is current. Additionally, applicants can submit applications for Employment Authorization Documents (EAD) and Advance Parole (AP) travel permission, providing essential flexibility while green card processing is underway.'
          }
        ]
      },
      {
        id: 'what-it-means-outside-us',
        title: 'What It Means If You Are Outside the U.S.',
        content: [
          {
            type: 'paragraph',
            text: 'Applicants located outside the United States will process their immigrant visas through Consular Processing at a U.S. Embassy or Consulate in their home country.'
          },
          {
            type: 'paragraph',
            text: 'Once Form I-140 is approved and transferred to the National Visa Center (NVC), applicants with current priority dates will receive notification to complete Form DS-260, submit required civil documents, and schedule medical appointments prior to their consular interview.'
          }
        ]
      },
      {
        id: 'eb1-india-warning',
        title: 'EB-1 India: The Date Holds, but the Warning Remains',
        content: [
          {
            type: 'paragraph',
            text: 'The EB-1 category for India remains established at February 1, 2022. While no retrogressions occurred in September, the Department of State emphasizes high demand in first-preference categories.'
          },
          {
            type: 'paragraph',
            text: 'Applicants eligible under EB-1A (Extraordinary Ability) or EB-1C (Multinational Executives) are advised to finalize and file petitions promptly to secure priority dates before fiscal year allocations resets in October.'
          }
        ]
      },
      {
        id: 'fiscal-year-end-warnings',
        title: 'Fiscal-Year-End Warnings: EB-2 and EB-5 Unreserved',
        content: [
          {
            type: 'paragraph',
            text: 'As Fiscal Year 2026 concludes on September 30, annual statutory visa limits for employment-based categories are nearing full utilization across multiple countries.'
          },
          {
            type: 'paragraph',
            text: 'If annual capacity is reached prior to midnight on September 30, USCIS or the Department of State may temporarily declare specific categories unavailable until October 1, 2026, when new FY 2027 numerical allocations take effect.'
          }
        ]
      },
      {
        id: 'september-30-deadline-changes',
        title: 'The September 30 Deadline Changes How to Read This Bulletin',
        content: [
          {
            type: 'paragraph',
            text: 'It is critical to distinguish between current bulletin availability and long-term priority date movements. Filings postmarked before September 30 will be adjudicated under FY 2026 rules, whereas filings submitted in October will align with the upcoming October 2026 Visa Bulletin.'
          }
        ]
      },
      {
        id: 'frequently-asked-questions',
        title: 'Frequently Asked Questions',
        content: [
          {
            type: 'faq',
            items: [
              {
                q: 'Can I file Form I-485 if my priority date becomes current in September?',
                a: 'Yes, provided USCIS designates the Final Action Dates chart (or Dates for Filing chart) for the active month, and your priority date is earlier than the cutoff date.'
              },
              {
                q: 'Does an EB-2 NIW applicant use the same Visa Bulletin chart as PERM EB-2?',
                a: 'Yes, both EB-2 PERM and EB-2 National Interest Waiver (NIW) fall under the employment-based second preference category and share identical priority date cutoffs.'
              },
              {
                q: 'What happens if a category retrogresses after I submit Form I-485?',
                a: 'Your pending I-485 application will remain on hold (in abeyance) with USCIS. You will retain your pending status benefits, including work authorization (EAD) and travel permit (AP), until your priority date becomes current again.'
              }
            ]
          }
        ]
      }
    ]
  },
  'electrical-engineering-defense': {
    title: 'EB-2 NIW and Grid Infrastructure: Why Electrical Engineering Is Now a National Defense Priority',
    date: 'July 17, 2026',
    readTime: '5 min read',
    author: {
      name: 'Bryan Hidalgo',
      avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=200&q=80'
    },
    heroImage: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=1200&q=80',
    introParagraphs: [
      'Electrical engineering has emerged as a cornerstone of U.S. national defense and critical infrastructure modernization. As grid stability, renewable integration, and high-voltage power electronics become central to domestic security, foreign electrical engineers with advanced degrees and specialized expertise are increasingly positioning their work for EB-2 National Interest Waiver (NIW) approvals.'
    ],
    sections: [
      {
        id: 'grid-modernization-security',
        title: 'The Intersection of Grid Modernization and National Security',
        content: [
          {
            type: 'paragraph',
            text: 'The United States electrical grid is undergoing its most significant technological transformation in over a century. U.S. federal agencies, including the Department of Energy (DOE) and Department of Defense (DOD), have repeatedly classified grid resilience, microgrid development, and cyber-physical security for power distribution as matters of high national priority.'
          },
          {
            type: 'paragraph',
            text: 'For engineers seeking an EB-2 NIW, establishing that their proposed endeavor has both substantial merit and national importance is the first prong of the landmark Matter of Dhanasar precedent. When an engineer’s research or technical leadership directly impacts grid reliability, fault protection, or high-capacity energy storage, USCIS adjudicators recognize the clear national scope of the endeavor.'
          }
        ]
      },
      {
        id: 'key-evidentiary-requirements',
        title: 'Key Evidentiary Requirements for Electrical Engineers Under Matter of Dhanasar',
        content: [
          {
            type: 'paragraph',
            text: 'To build a successful EB-2 NIW petition without employer sponsorship, applicants must demonstrate:'
          },
          {
            type: 'list',
            items: [
              'Substantial Merit & National Importance: Documentation showing how power system engineering, smart grid algorithms, or semiconductor design advances federal infrastructure goals.',
              'Well-Positioned to Advance the Endeavor: Track record including peer-reviewed publications, patents, key technical roles on multi-million dollar infrastructure projects, and industry citations.',
              'Balance of Factors: Evidence demonstrating that on balance, waiving the labor certification requirement benefits the economic and technological standing of the United States.'
            ]
          }
        ]
      },
      {
        id: 'strategic-guidance-niw',
        title: 'Strategic Guidance from Experienced NIW Attorneys',
        content: [
          {
            type: 'paragraph',
            text: 'At Susi Visa Experts, our legal team regularly works with engineers, researchers, and technical executives to translate technical accomplishments into persuasive legal arguments. By demonstrating how your work directly supports critical U.S. infrastructure and defense objectives, we help build robust petitions that meet strict USCIS adjudication standards.'
          }
        ]
      }
    ]
  },
  'mass-visa-pause-motion': {
    title: "Amid Reports of Mass Visa 'Pause,' Groups File Emergency Motion to Enforce Court Order Striking Down 75-Country Visa Ban",
    date: 'August 12, 2026',
    readTime: '6 min read',
    author: {
      name: 'Carlos M. Colombo',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80'
    },
    heroImage: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=1200&q=80',
    introParagraphs: [
      'Civil rights organizations and legal advocacy groups have filed an emergency motion in U.S. Federal District Court requesting immediate enforcement of prior judicial orders enjoining executive visa restrictions across 75 designated nations.'
    ],
    sections: [
      {
        id: 'background-litigation',
        title: 'Background of the Litigation',
        content: [
          {
            type: 'paragraph',
            text: 'Following administrative delays and consular processing holds, litigation teams filed federal class action challenges to prevent arbitrary delays for employment-based and treaty visa applicants worldwide.'
          }
        ]
      },
      {
        id: 'emergency-motion-details',
        title: 'Details of the Emergency Court Filing',
        content: [
          {
            type: 'paragraph',
            text: 'The emergency motion urges the federal court to hold administrative agencies accountable to existing injunctions, ensuring consular posts resume regular visa processing without delay.'
          }
        ]
      }
    ]
  }
};

export default function NewsDetail() {
  const { articleId } = useParams();
  const [activeSectionId, setActiveSectionId] = useState('');

  // Fallback to september-2026-visa-bulletin or electrical-engineering-defense if id not matched
  const article = articlesDatabase[articleId] || articlesDatabase['september-2026-visa-bulletin'];

  // Filter 3 related articles directly from imported NewsResources data
  const relatedArticles = allNewsArticles.filter(art => art.id !== articleId).slice(0, 3);

  // Scroll spy effect to highlight active section in TOC
  useEffect(() => {
    const handleScroll = () => {
      if (!article.sections) return;
      const scrollPosition = window.scrollY + 180;

      for (let i = article.sections.length - 1; i >= 0; i--) {
        const section = document.getElementById(article.sections[i].id);
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSectionId(article.sections[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial check
    return () => window.removeEventListener('scroll', handleScroll);
  }, [article]);

  const handleTocClick = (e, targetId) => {
    e.preventDefault();
    setActiveSectionId(targetId);
    const element = document.getElementById(targetId);
    if (element) {
      const yOffset = -110; // Header clearance
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <div className="news-detail-page">
      
      {/* Floating Social Share Bar on Left Edge */}
      <div className="social-share-fixed-bar">
        <button className="share-icon-btn facebook-btn" aria-label="Share on Facebook" title="Share on Facebook">
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
          </svg>
        </button>

        <button className="share-icon-btn linkedin-btn" aria-label="Share on LinkedIn" title="Share on LinkedIn">
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
          </svg>
        </button>

        <button className="share-icon-btn copylink-btn" aria-label="Copy Article Link" title="Copy Link">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path>
            <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path>
          </svg>
        </button>
      </div>

      {/* Hero Header Banner Section */}
      <section className="news-hero-banner">
        <div className="news-hero-graphic" aria-hidden="true">
          CH
        </div>

        <div className="news-hero-container">
          <div className="news-hero-content">
            <div className="news-read-time">
              <svg className="clock-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"></circle>
                <polyline points="12 6 12 12 16 14"></polyline>
              </svg>
              <span>{article.readTime}</span>
            </div>

            <h1 className="news-hero-title">
              {article.title}
            </h1>

            <div className="news-pub-date">
              {article.date}
            </div>

            <div className="news-author-row">
              <img 
                src={article.author.avatar} 
                alt={article.author.name} 
                className="author-avatar" 
              />
              <span className="author-name">{article.author.name}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main 2-Column Section: Left Sticky "On This Page" Sidebar + Right Article Details */}
      <section className="news-article-body-section">
        <div className="news-main-layout-container">

          {/* LEFT COLUMN: Sticky Table of Contents Sidebar */}
          <aside className="news-sidebar-col">
            <div className="on-this-page-widget">
              <h3 className="on-this-page-title">On This Page</h3>

              {article.sections && article.sections.length > 0 && (
                <nav className="on-this-page-nav">
                  <ul className="on-this-page-list">
                    {article.sections.map((sec) => (
                      <li key={sec.id} className={`toc-item ${activeSectionId === sec.id ? 'active' : ''}`}>
                        <a 
                          href={`#${sec.id}`}
                          onClick={(e) => handleTocClick(e, sec.id)}
                          className="toc-link"
                        >
                          <span className="toc-check-badge">
                            <svg className="toc-check-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                              <polyline points="20 6 9 17 4 12"></polyline>
                            </svg>
                          </span>
                          <span className="toc-text">{sec.title}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              )}

              {/* Evaluate Your Profile CTA Button */}
              <button className="btn-evaluate-profile evaluate-profile-sidebar-btn">
                EVALUATE YOUR PROFILE
              </button>
            </div>
          </aside>

          {/* RIGHT COLUMN: Main Article Details Content */}
          <main className="news-details-col">
            
            {/* Breadcrumb Back Link */}
            <div className="news-breadcrumb">
              <Link to="/resources" className="back-link">
                &larr; Back to News &amp; Resources
              </Link>
            </div>

            {/* Intro Paragraphs */}
            {article.introParagraphs && article.introParagraphs.length > 0 && (
              <div className="article-intro-block">
                {article.introParagraphs.map((pText, pIdx) => (
                  <p key={pIdx} className="prose-p intro-p">{pText}</p>
                ))}
              </div>
            )}

            {/* Dynamic Content Sections */}
            {article.sections && article.sections.map((section) => (
              <section key={section.id} id={section.id} className="article-content-section">
                
                <h2 className="prose-h2 section-heading-title">{section.title}</h2>

                {section.content.map((block, bIdx) => {
                  if (block.type === 'paragraph') {
                    return <p key={bIdx} className="prose-p">{block.text}</p>;
                  }

                  if (block.type === 'list') {
                    return (
                      <ul key={bIdx} className="prose-list">
                        {block.items.map((itemText, iIdx) => (
                          <li key={iIdx}>{itemText}</li>
                        ))}
                      </ul>
                    );
                  }

                  if (block.type === 'table') {
                    return (
                      <div key={bIdx} className="visa-bulletin-table-wrapper">
                        <table className="visa-bulletin-table">
                          <thead>
                            <tr>
                              {block.columns.map((colName, cIdx) => (
                                <th key={cIdx}>{colName}</th>
                              ))}
                            </tr>
                          </thead>
                          <tbody>
                            {block.rows.map((row, rIdx) => (
                              <tr key={rIdx}>
                                {row.map((cell, cellIdx) => (
                                  <td key={cellIdx} className={cellIdx === 0 ? 'category-cell' : ''}>
                                    {cell}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    );
                  }

                  if (block.type === 'faq') {
                    return (
                      <div key={bIdx} className="faq-accordion-block">
                        {block.items.map((faq, fIdx) => (
                          <div key={fIdx} className="faq-item-card">
                            <h4 className="faq-question-title">{faq.q}</h4>
                            <p className="faq-answer-text">{faq.a}</p>
                          </div>
                        ))}
                      </div>
                    );
                  }

                  return null;
                })}

              </section>
            ))}

            {/* Related Visas Box */}
            <div className="related-visas-box">
              <h4 className="related-title">Explore Related Visa Options:</h4>
              <div className="related-links-flex">
                <Link to="/immigration/eb-2-niw-visa" className="related-link-pill">EB-2 NIW Visa</Link>
                <Link to="/immigration/eb-1a-visa" className="related-link-pill">EB-1A Visa</Link>
                <Link to="/immigration/e-2-visa" className="related-link-pill">E-2 Investor Visa</Link>
                <Link to="/immigration/o-1a-visa" className="related-link-pill">O-1A Visa</Link>
              </div>
            </div>

          </main>

        </div>
      </section>

      {/* Related Articles Section (Matching reference screenshot media_1788441738788.png) */}
      <section className="related-articles-section">
        <div className="related-articles-container">
          <h2 className="related-articles-heading">Related Articles</h2>

          <div className="related-articles-grid">
            {relatedArticles.map((relArt) => (
              <Link key={relArt.id} to={`/news/${relArt.id}`} className="related-article-card">
                
                {/* Top Graphic Banner */}
                <div className="related-card-banner">
                  <img 
                    src={relArt.bgImage} 
                    alt={relArt.title} 
                    className="related-banner-bg" 
                  />
                  <div className="related-banner-overlay" style={{ background: relArt.bgGradient }}>
                    <div className="related-banner-logo">
                      <span className="related-logo-symbol">(H)</span> Susi Visa Experts
                    </div>
                    <h3 className="related-banner-text">{relArt.bannerTitle}</h3>
                    <div className="related-banner-divider"></div>
                    <span className="related-card-badge">{relArt.badge}</span>
                  </div>
                </div>

                {/* White Card Body */}
                <div className="related-card-body">
                  <h4 className="related-card-title">{relArt.title}</h4>

                  <div className="read-more-link">
                    <span>Read More</span>
                    <div className="read-more-circle-icon">
                      <svg className="read-more-arrow-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="7" y1="17" x2="17" y2="7"></line>
                        <polyline points="7 7 17 7 17 17"></polyline>
                      </svg>
                    </div>
                  </div>
                </div>

              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <BottomCtaBanner />

    </div>
  );
}
