import React, { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import RecognitionSection from '../../components/RecognitionSection';
import BottomCtaBanner from '../../components/BottomCtaBanner';
import './FederalLitigation.css';

export default function FederalLitigation() {
  const navigate = useNavigate();

  const whatWeDoRef = useRef(null);
  const leadershipRef = useRef(null);

  const [isWhatWeDoVisible, setIsWhatWeDoVisible] = useState(false);
  const [isLeadershipVisible, setIsLeadershipVisible] = useState(false);

  useEffect(() => {
    const observerWhat = new IntersectionObserver(([entry]) => setIsWhatWeDoVisible(entry.isIntersecting), { threshold: 0.08 });
    const observerLead = new IntersectionObserver(([entry]) => setIsLeadershipVisible(entry.isIntersecting), { threshold: 0.08 });

    if (whatWeDoRef.current) observerWhat.observe(whatWeDoRef.current);
    if (leadershipRef.current) observerLead.observe(leadershipRef.current);

    return () => {
      if (whatWeDoRef.current) observerWhat.unobserve(whatWeDoRef.current);
      if (leadershipRef.current) observerLead.unobserve(leadershipRef.current);
    };
  }, []);

  const litigationCards = [
    {
      title: "CHALLENGING EB-1A DENIALS",
      link: "#contact",
      image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "CHALLENGING I-829 DENIALS",
      link: "#contact",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "I-829 MANDAMUS: FEDERAL LITIGATION FOR DELAYED PETITIONS",
      link: "#contact",
      image: "https://images.unsplash.com/photo-1505664194779-8beaceb93744?auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "EB-5 MANDAMUS: FEDERAL LITIGATION FOR DELAYED EB-5 PETITIONS",
      link: "#contact",
      image: "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=800&q=80"
    }
  ];

  return (
    <div className="federal-litigation-page">
      {/* Hero Section matching exact colombohurdlaw.com practice-hero specifications */}
      <section className="practice-hero-banner">
        <div className="practice-hero-container">
          <div className="practice-hero-content">
            <h1 className="practice-hero-title">
              Federal Immigration Litigation
            </h1>
            <p className="practice-hero-description">
              When an immigration matter turns on questions of law, procedure, or timing that an agency will not correct on its own, federal court is often the most effective path to relief and clarity. Colombo &amp; Hurd's Federal Immigration Litigation Practice represents high-skilled professionals, entrepreneurs, investors, universities, research labs, and employers in cases that demand decisive, precedent-oriented advocacy. We litigate across U.S. district courts and courts of appeals to correct unlawful agency action, enforce reasonable timelines, and secure fair, transparent adjudication that the statutes and regulations require.
            </p>
            <p className="practice-hero-description hero-desc-p2">
              The practice is led by Sarah Wilson, former Assistant Director in the Department of Justice's Office of Immigration Litigation and, in 2025, Acting Deputy Assistant Attorney General in the Civil Division. Under her direction, our team brings disciplined case selection, rigorous administrative-record analysis, and remedy-first litigation strategy to matters with both client-specific and system-level impact.
            </p>

            <div className="hero-cta-wrapper">
              <a href="#contact" className="btn-evaluate-pill btn-evaluate-profile">
                EVALUATE MY CASE
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Recognition / Badges Banner */}
      <RecognitionSection title="More than 20 years of Excellence in Immigration Law" />

      {/* What We Do Section */}
      <section className={`litigation-whatwedo-section ${isWhatWeDoVisible ? 'in-view' : ''}`} ref={whatWeDoRef}>
        <div className="litigation-whatwedo-container">

          <h2 className="whatwedo-main-heading">What We Do</h2>

          <div className="litigation-block lit-delay-1">
            <h3 className="litigation-h3">Rulemaking &amp; High-Impact APA Litigation</h3>
            <p className="litigation-p">
              We file Administrative Procedure Act (APA) challenges when rules, guidance, policy memoranda, or entrenched adjudication practices stray from statutory authority, undermine due process, or impose evidentiary demands the law does not support. These cases are built to do more than win one matter; they are designed to clarify the law and improve the rules of the road for everyone who follows.
            </p>
            <p className="litigation-p">
              Typical patterns include new regulations, policies, or agency “interpretations” that restrict access to benefits for high-skilled applicants or introduce outcome-determinative criteria without proper notice and comment; program-level shifts, formal or informal, that yield inconsistent results across service centers, consular posts, or circuits; and guidance that instructs adjudicators to discount qualified expert testimony, peer-reviewed publications, or market validation in ways that conflict with statute and regulation.
            </p>
            <p className="litigation-p">
              We litigate with record strategy from the outset by framing claims for review under APA §706(2), moving where appropriate to complete or supplement the administrative record, and preserving issues for appeal. The goal is simple: restore fidelity to statute and regulation, require reasoned decision making, and produce clarity that endures beyond a single case.
            </p>
          </div>

          <div className="lititeration-block lit-delay-2">
            <h3 className="litigation-h3">High-Skilled Denial Litigation</h3>
            <p className="litigation-p">
              We directly challenge improper denials in the classifications that drive U.S. competitiveness including extraordinary ability, national-interest, and other talent-based or research-driven categories. These suits focus the court on three recurring legal errors: unreasoned rejection of expert testimony or other probative evidence, misapplication of evidentiary standards that should be applied flexibly and holistically rather than as rigid checklists, and misunderstandings of the petitioner’s field that substitute assumptions for a careful reading of the record in complex disciplines such as AI, biotech, fintech, advanced manufacturing, and energy.
            </p>
            <p className="litigation-p">
              We identify legal and procedural errors and tie them to APA standards instead of relitigating factual disputes; we determine whether a motion to complete or supplement the administrative record is warranted and position the matter for remand with instructions rather than an open-ended do-over; and we brief with appellate review in mind so questions presented and standards of review are clean and durable. We pursue these cases for Colombo &amp; Hurd clients and for outside counsel nationwide when a strong agency filing has been denied and federal court relief is the appropriate next step.
            </p>
          </div>

          <div className="litigation-block lit-delay-3">
            <h3 className="litigation-h3">Unreasonable-Delay &amp; Mandamus (APA §706(1))</h3>
            <p className="litigation-p">
              Delays that run for months or years can derail hiring, research timelines, investment milestones, and family plans. When a discrete agency action has been unlawfully withheld or unreasonably delayed, we bring APA §706(1) and mandamus actions to compel a decision. Our delay practice is distinguished by disciplined use of the Time, Reason, Administrative burden, and Consensus (TRAC) factors aligned with statutory priorities, agency guidance, and the public and private stakes; by pre-suit rigor that builds a clear record of service requests, ombudsman and Congressional engagement, and escalation to agency counsel so the court sees litigation as a last resort; and by deliberate venue and remedy strategy that compels timely action while preserving the client’s merits arguments.
            </p>
            <p className="litigation-p">
              In consular matters, where prolonged administrative processing blocks visa issuance, we frame claims that respect consular doctrines while squarely addressing unreasonable inaction. The objective is prompt adjudication consistent with law, not a predetermined outcome the agency has not yet reached; our filings are calibrated to that line and courts understand the difference.
            </p>
          </div>

          <div className="litigation-block lit-delay-4">
            <h3 className="litigation-h3">Who We Represent</h3>
            <p className="litigation-p">
              We represent high-skilled professionals across STEM and creative sectors, including scientists, engineers, founders, product leaders, artists, athletes, and scholars; employers and investors ranging from venture-backed startups to public companies, research labs, universities, hospitals, and funds; and families and individuals whose plans depend on fair, timely adjudication and lawful application of the rules. Because immigration strategy sits inside business and research realities, we work with an understanding of funding rounds and runway, grant cycles, lab staffing, clinical trials, product launches, regulatory milestones, and compliance obligations.
            </p>
          </div>

        </div>
      </section>

      {/* Federal Litigation Focus Cards Grid */}
      <section className="litigation-focus-section">
        <div className="litigation-focus-container">
          <div className="litigation-cards-grid">
            {litigationCards.map((card, idx) => (
              <a href={card.link} key={idx} className="litigation-card btn-evaluate-profile">
                <img src={card.image} alt={card.title} className="litigation-card-bg-img" />
                <div className="litigation-card-bg-overlay"></div>
                <div className="litigation-card-content">
                  <span className="litigation-card-title">{card.title}</span>
                  <div className="litigation-card-arrow">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="7" y1="17" x2="17" y2="7"></line>
                      <polyline points="7 7 17 7 17 17"></polyline>
                    </svg>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Section matching media_17882563243.png */}
      <section className={`litigation-leadership-section ${isLeadershipVisible ? 'in-view' : ''}`} ref={leadershipRef}>
        <div className="litigation-leadership-container">
          <div className="leadership-header-wrap">
            <div className="leadership-divider"></div>
            <h2 className="leadership-heading">Leadership</h2>
            <div className="leadership-divider"></div>
          </div>

          <div className="leadership-card-center">
            <div 
              className="leader-profile-card"
              onClick={() => navigate('/our-people/sarah-wilson')}
            >
              <div className="leader-img-wrapper">
                <img 
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80" 
                  alt="Sarah Wilson" 
                  className="leader-img" 
                />
                <div className="leader-card-badge">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path d="M7 17L17 7M17 7H7M17 7V17" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              </div>

              <div className="leader-info">
                <Link to="/our-people/sarah-wilson" className="leader-name">
                  Sarah Wilson
                </Link>
                <p className="leader-role">
                  Partner &amp; Federal Immigration Litigation Practice Leader
                </p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Bottom CTA Banner Section */}
      <BottomCtaBanner />

    </div>
  );
}
