import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { TEAM_MEMBERS } from '../data/teamData';
import BottomCtaBanner from '../components/BottomCtaBanner';
import './OurPeople.css';

export default function OurPeople() {
  const navigate = useNavigate();
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.08 }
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

  return (
    <div className={`our-people-page ${isVisible ? 'in-view' : ''}`} ref={sectionRef}>
      <div className="our-people-container">
        
        {/* Hero Section with Large Group Photo Banner */}
        <section className="our-people-hero">
          <div className="our-people-banner-wrapper">
            <img 
              src="/our-people-team.jpg" 
              alt="Our Attorneys and Leaders Team Photo" 
              className="our-people-banner-img" 
            />
          </div>

          <div className="our-people-title-area">
            <span className="about-script">About</span>
            <h1 className="our-people-heading">Our Attorneys and Leaders</h1>
          </div>
        </section>

        {/* 4-Column Team Member Cards Grid */}
        <div className="team-grid">
          {TEAM_MEMBERS.map((member, idx) => (
            <div 
              key={member.id} 
              className={`team-card card-delay-${(idx % 4) + 1}`}
              onClick={() => navigate(`/our-people/${member.id}`)}
            >
              {/* Rounded Portrait Image Container with Arrow Icon Badge */}
              <div className="team-card-img-wrapper">
                <img 
                  src={member.image} 
                  alt={member.name} 
                  className="team-card-img" 
                  loading="lazy"
                />
                {/* Arrow Icon Badge in bottom-right corner */}
                <div className="team-card-badge">
                  <svg viewBox="0 0 24 24" fill="none">
                    <path d="M7 17L17 7M17 7H7M17 7V17" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              </div>

              {/* Text Info Below Image */}
              <div className="team-card-info">
                <h3 className="team-card-name">{member.name}</h3>
                <p className="team-card-role">{member.role}</p>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Bottom CTA Banner */}
      <BottomCtaBanner />
    </div>
  );
}
