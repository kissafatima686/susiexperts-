import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import BottomCtaBanner from '../components/BottomCtaBanner';
import './NewsResources.css';

export const newsArticlesPage1 = [
  {
    id: 'electrical-engineering-defense',
    title: 'EB-2 NIW and Grid Infrastructure: Why Electrical Engineering Is Now a National Defense Priority',
    category: 'immigration-guides',
    badge: 'EB-2 NIW AND GRID INFRASTRUCTURE',
    bannerTitle: 'Why Electrical Engineering Is Now a National Defense Priority',
    bgGradient: 'linear-gradient(135deg, rgba(3, 21, 54, 0.92) 0%, rgba(5, 40, 101, 0.88) 100%)',
    bgImage: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'mass-visa-pause-motion',
    title: "Amid Reports of Mass Visa 'Pause,' Groups File Emergency Motion to Enforce Court Order Striking Down 75-Country Visa Ban",
    category: 'litigation-updates',
    badge: 'SUSI VISA EXPERTS AND PARTNERS',
    bannerTitle: 'File Emergency Motion After Reports of Mass Visa "Pause"',
    bgGradient: 'linear-gradient(135deg, rgba(3, 21, 54, 0.92) 0%, rgba(5, 40, 101, 0.88) 100%)',
    bgImage: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'september-2026-visa-bulletin',
    title: 'September 2026 Visa Bulletin: EB-2 Holds Current as the Fiscal Year Ends',
    category: 'visa-bulletins',
    badge: 'SEPTEMBER 2026 VISA BULLETIN',
    bannerTitle: 'EB-2 Holds as Fiscal Year Ends',
    bgGradient: 'linear-gradient(135deg, rgba(4, 31, 77, 0.92) 0%, rgba(6, 52, 128, 0.88) 100%)',
    bgImage: 'https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'e2-visa-south-korean-investors',
    title: 'E-2 Visa for South Korean Investors: Eligibility, Investment Requirements, and the Seoul Application Process',
    category: 'immigration-guides',
    badge: 'U.S. TREATY INVESTOR GUIDE',
    bannerTitle: 'E-2 Visa for South Korean Investors',
    bgGradient: 'linear-gradient(135deg, rgba(5, 35, 88, 0.92) 0%, rgba(10, 61, 145, 0.88) 100%)',
    bgImage: 'https://images.unsplash.com/photo-1538428494232-9c0d8a3ab396?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'chambers-usa-2026-recognition',
    title: 'Susi Visa Experts Earns Top Tier Recognition in 2026 Chambers USA Immigration Rankings',
    category: 'firm-news',
    badge: 'CHAMBERS USA 2026',
    bannerTitle: 'Recognized Among Nation\'s Top Immigration Law Firms',
    bgGradient: 'linear-gradient(135deg, rgba(3, 21, 54, 0.92) 0%, rgba(5, 40, 101, 0.88) 100%)',
    bgImage: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'o1a-ai-founders-guide',
    title: 'Navigating O-1A Visas for AI & Emerging Tech Founders in 2026',
    category: 'immigration-guides',
    badge: 'TECH & FOUNDERS GUIDE',
    bannerTitle: 'O-1A Visas for AI & Emerging Tech Founders',
    bgGradient: 'linear-gradient(135deg, rgba(4, 31, 77, 0.92) 0%, rgba(6, 52, 128, 0.88) 100%)',
    bgImage: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80'
  }
];

export const newsArticlesPage2 = [
  {
    id: 'eb2-niw-stem-priorities',
    title: 'USCIS Issues New Policy Guidance on EB-2 NIW STEM Priorities & Critical Technology Fields',
    category: 'visa-bulletins',
    badge: 'POLICY UPDATE',
    bannerTitle: 'EB-2 NIW STEM Guidance Released',
    bgGradient: 'linear-gradient(135deg, rgba(3, 21, 54, 0.92) 0%, rgba(5, 40, 101, 0.88) 100%)',
    bgImage: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'l1a-executive-transfers-2026',
    title: 'L-1A Executive Transfers: Essential Compliance Strategies for Multinational Corporations',
    category: 'immigration-guides',
    badge: 'EXECUTIVE IMMIGRATION',
    bannerTitle: 'L-1A Executive Compliance Strategies',
    bgGradient: 'linear-gradient(135deg, rgba(4, 31, 77, 0.92) 0%, rgba(6, 52, 128, 0.88) 100%)',
    bgImage: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'eb5-regional-center-updates',
    title: 'EB-5 Regional Center Investment Trends: Navigating Targeted Employment Areas & Rural Project Advantages',
    category: 'immigration-guides',
    badge: 'INVESTOR VISA GUIDE',
    bannerTitle: 'EB-5 Regional Center & TEA Advantage',
    bgGradient: 'linear-gradient(135deg, rgba(5, 35, 88, 0.92) 0%, rgba(10, 61, 145, 0.88) 100%)',
    bgImage: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80'
  }
];

export default function NewsResources() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);

  const activeDataList = currentPage === 1 ? newsArticlesPage1 : newsArticlesPage2;

  const filteredArticles = selectedCategory === 'all'
    ? activeDataList
    : activeDataList.filter(art => art.category === selectedCategory);

  const handleNextPage = () => {
    setCurrentPage(prev => (prev < 18 ? prev + 1 : 1));
    window.scrollTo({ top: 300, behavior: 'smooth' });
  };

  return (
    <div className="news-resources-page">
      <div className="news-resources-container">
        
        {/* Header Row with Title and Select Dropdown */}
        <div className="news-header-row">
          <h1 className="news-page-title">News &amp; Resources</h1>

          <div className="category-select-wrapper">
            <select 
              className="category-select" 
              value={selectedCategory} 
              onChange={(e) => setSelectedCategory(e.target.value)}
              aria-label="Select a Category"
            >
              <option value="all">Select a Category</option>
              <option value="firm-news">Firm News &amp; Announcements</option>
              <option value="visa-bulletins">Visa Bulletins &amp; Policy Updates</option>
              <option value="immigration-guides">Immigration Guides</option>
              <option value="litigation-updates">Litigation &amp; Court Updates</option>
            </select>
            <div className="select-chevron-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="6 9 12 15 18 9"></polyline>
              </svg>
            </div>
          </div>
        </div>

        {/* Featured Article Banner Card */}
        <div className="featured-news-wrapper">
          <div className="featured-news-card">
            
            {/* Left Graphic Banner Image */}
            <div className="featured-news-img-col">
              <div className="featured-img-overlay">
                <div className="chambers-badge-top">
                  <span className="badge-chambers-text">Chambers USA 2026</span>
                </div>
                <h3 className="featured-overlay-title">
                  Susi Visa Experts Recognized as <strong>Leading Immigration Law Firm</strong> in Chambers USA 2026
                </h3>
                <div className="featured-overlay-logo">
                  <span className="logo-symbol">(H)</span> Susi Visa Experts
                </div>
              </div>
              <img 
                src="https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=1000&q=80" 
                alt="Statue of Liberty Chambers USA 2026 Recognition" 
                className="featured-bg-img" 
              />
            </div>

            {/* Right White Content Box */}
            <div className="featured-news-content-col">
              <h2 className="featured-news-title">
                Susi Visa Experts Recognized Among Nation's Leading Immigration Law Firms in 2026 Chambers USA Guide
              </h2>

              <Link to="/news/chambers-usa-2026-recognition" className="read-more-link">
                <span>Read More</span>
                <div className="read-more-circle-icon">
                  <svg className="read-more-arrow-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="7" y1="17" x2="17" y2="7"></line>
                    <polyline points="7 7 17 7 17 17"></polyline>
                  </svg>
                </div>
              </Link>
            </div>

          </div>
        </div>

        {/* 3-Column Articles Grid */}
        <div className="news-cards-grid">
          {filteredArticles.map((article) => (
            <Link key={article.id} to={`/news/${article.id}`} className="news-card-item">
              
              {/* Graphic Banner Top */}
              <div className="news-card-banner">
                <img 
                  src={article.bgImage} 
                  alt={article.title} 
                  className="news-banner-bg" 
                />
                <div className="news-banner-overlay" style={{ background: article.bgGradient }}>
                    <div className="banner-logo">
                      <span className="banner-logo-icon">(H)</span> Susi Visa Experts
                    </div>
                  <h3 className="news-banner-text">{article.bannerTitle}</h3>
                  <div className="banner-divider"></div>
                  <span className="news-card-badge">{article.badge}</span>
                </div>
              </div>

              {/* White Card Body */}
              <div className="news-card-body">
                <h4 className="news-card-title">{article.title}</h4>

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

        {/* Pagination Bar */}
        <div className="news-pagination-bar">
          <div className="pagination-numbers">
            <button 
              className={`page-num-btn ${currentPage === 1 ? 'active' : ''}`}
              onClick={() => setCurrentPage(1)}
            >
              1
            </button>
            <button 
              className={`page-num-btn ${currentPage === 2 ? 'active' : ''}`}
              onClick={() => setCurrentPage(2)}
            >
              2
            </button>
            <span className="page-ellipsis">...</span>
            <button 
              className={`page-num-btn ${currentPage === 18 ? 'active' : ''}`}
              onClick={() => setCurrentPage(18)}
            >
              18
            </button>
          </div>

          <button 
            className="pagination-next-circle-btn"
            onClick={handleNextPage}
            title="Next Page"
            aria-label="Next Page"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="7" y1="17" x2="17" y2="7"></line>
              <polyline points="7 7 17 7 17 17"></polyline>
            </svg>
          </button>
        </div>

      </div>

      {/* Imported Bottom CTA Banner */}
      <BottomCtaBanner />
    </div>
  );
}
