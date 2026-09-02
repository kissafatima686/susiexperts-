import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import TestimonialsSection from '../components/TestimonialsSection';
import BottomCtaBanner from '../components/BottomCtaBanner';
import './CaseStudies.css';

const caseStudiesGridDataPage1 = [
  {
    id: 'it-specialist-mexico',
    title: 'EB-2 NIW Green Card Case Study: Approval for IT Specialist from Mexico',
    image: '/case-it-mexico.jpg',
    flag: '🇲🇽'
  },
  {
    id: 'cybersecurity-mexico',
    title: 'EB-2 NIW Green Card Case Study: Approval for Automotive Cybersecurity Professional from Mexico',
    image: '/case-auto-cyber.jpg',
    flag: '🇲🇽'
  },
  {
    id: 'clinical-researcher-germany',
    title: 'EB-2 NIW Green Card Case Study: Approval for Clinical Research Scientist from Germany',
    image: '/case-it-mexico.jpg',
    flag: '🇩🇪'
  },
  {
    id: 'civil-engineer-chile',
    title: 'EB-2 NIW Green Card Case Study: Approval for Civil Engineer from Chile',
    image: '/case-auto-cyber.jpg',
    flag: '🇨🇱'
  },
  {
    id: 'dentist-venezuela',
    title: 'EB-2 NIW Green Card Case Study: Approval for Dentist from Venezuela',
    image: '/case-it-mexico.jpg',
    flag: '🇻🇪'
  },
  {
    id: 'civil-engineer-philippines',
    title: 'EB-2 NIW Green Card Case Study: Approval for Civil Engineer from Philippines',
    image: '/case-auto-cyber.jpg',
    flag: '🇵🇭'
  }
];

const caseStudiesGridDataPage2 = [
  {
    id: 'data-scientist-brazil',
    title: 'EB-2 NIW Green Card Case Study: Approval for Data Scientist from Brazil',
    image: '/case-auto-cyber.jpg',
    flag: '🇧🇷'
  },
  {
    id: 'biomedical-engineer-india',
    title: 'EB-1A Green Card Case Study: Approval for Biomedical Engineer from India',
    image: '/case-it-mexico.jpg',
    flag: '🇮🇳'
  },
  {
    id: 'ai-researcher-canada',
    title: 'EB-2 NIW Green Card Case Study: Approval for AI Researcher from Canada',
    image: '/case-auto-cyber.jpg',
    flag: '🇨🇦'
  },
  {
    id: 'fintech-founder-uk',
    title: 'O-1A Visa Case Study: Approval for Fintech Founder from United Kingdom',
    image: '/case-it-mexico.jpg',
    flag: '🇬🇧'
  },
  {
    id: 'software-architect-colombia',
    title: 'EB-2 NIW Green Card Case Study: Approval for Software Architect from Colombia',
    image: '/case-auto-cyber.jpg',
    flag: '🇨🇴'
  },
  {
    id: 'robotics-engineer-japan',
    title: 'EB-1A Green Card Case Study: Approval for Robotics Engineer from Japan',
    image: '/case-it-mexico.jpg',
    flag: '🇯🇵'
  }
];

export default function CaseStudies() {
  const [currentPage, setCurrentPage] = useState(1);

  const currentCards = currentPage === 1 ? caseStudiesGridDataPage1 : caseStudiesGridDataPage2;

  const handleNextPage = () => {
    setCurrentPage((prev) => (prev < 23 ? prev + 1 : 1));
    window.scrollTo({ top: 300, behavior: 'smooth' });
  };

  return (
    <div className="case-studies-page">
      <div className="case-studies-container">
        
        {/* Main Heading */}
        <h1 className="case-studies-title">Case Studies</h1>

        {/* Featured Case Study Section */}
        <div className="featured-case-wrapper">
          <span className="featured-tag-label">Featured</span>

          <div className="featured-case-card">
            
            {/* Left Column: Crisp Graphic Image */}
            <div className="featured-card-image-col">
              <img 
                src="/eb2-economist-banner.jpg" 
                alt="EB-2 NIW Case Study: Approval for an Economist from South Africa" 
                className="featured-card-img" 
              />
            </div>

            {/* Right Column: Content Details */}
            <div className="featured-card-content-col">
              <h3 className="featured-case-heading">
                EB-2 NIW Case Study: Approval for an Economist from South Africa
              </h3>

              <Link to="/case-studies/eb-2-niw-economist" className="featured-read-more">
                <span>Read More</span>
                <svg className="read-more-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="7" y1="17" x2="17" y2="7"></line>
                  <polyline points="7 7 17 7 17 17"></polyline>
                </svg>
              </Link>
            </div>

          </div>
        </div>

        {/* 3-Column Case Studies Grid */}
        <div className="case-grid-wrapper">
          {currentCards.map((item) => (
            <Link 
              key={item.id} 
              to={`/case-studies/${item.id}`} 
              className="case-grid-card"
            >
              {/* Graphic Banner */}
              <div className="grid-card-banner">
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="grid-card-img" 
                />
                <div className="grid-card-badge-overlay">
                  <div className="grid-badge-content">
                    <span className="grid-badge-heading">EB-2 NIW</span>
                    <span className="grid-badge-sub">APPROVAL</span>
                    <span className="grid-badge-flag">{item.flag}</span>
                  </div>
                </div>
              </div>

              {/* Title Below Banner */}
              <h4 className="grid-card-title">
                {item.title}
              </h4>
            </Link>
          ))}
        </div>

        {/* Pagination Bar Matching Reference Screenshot */}
        <div className="case-pagination-bar">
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
              className={`page-num-btn ${currentPage === 23 ? 'active' : ''}`}
              onClick={() => setCurrentPage(23)}
            >
              23
            </button>
          </div>

          <button 
            className="pagination-next-btn"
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

      {/* Imported Testimonials Section from Home Page */}
      <TestimonialsSection />

      {/* Imported Bottom CTA Banner from Home Page */}
      <BottomCtaBanner />
    </div>
  );
}
