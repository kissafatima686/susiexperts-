import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import BottomCtaBanner from '../../components/BottomCtaBanner';
import './FoundersStartups.css';

export default function FoundersStartups() {
  const [openFaqIndex, setOpenFaqIndex] = useState(null);

  const buildSectionRef = useRef(null);
  const visaSectionRef = useRef(null);
  const guideSectionRef = useRef(null);
  const faqSectionRef = useRef(null);
  const storiesSectionRef = useRef(null);

  const [isBuildVisible, setIsBuildVisible] = useState(false);
  const [isVisaVisible, setIsVisaVisible] = useState(false);
  const [isGuideVisible, setIsGuideVisible] = useState(false);
  const [isFaqVisible, setIsFaqVisible] = useState(false);
  const [isStoriesVisible, setIsStoriesVisible] = useState(false);

  useEffect(() => {
    const observerBuild = new IntersectionObserver(([entry]) => setIsBuildVisible(entry.isIntersecting), { threshold: 0.08 });
    const observerVisa = new IntersectionObserver(([entry]) => setIsVisaVisible(entry.isIntersecting), { threshold: 0.08 });
    const observerGuide = new IntersectionObserver(([entry]) => setIsGuideVisible(entry.isIntersecting), { threshold: 0.08 });
    const observerFaq = new IntersectionObserver(([entry]) => setIsFaqVisible(entry.isIntersecting), { threshold: 0.08 });
    const observerStories = new IntersectionObserver(([entry]) => setIsStoriesVisible(entry.isIntersecting), { threshold: 0.08 });

    if (buildSectionRef.current) observerBuild.observe(buildSectionRef.current);
    if (visaSectionRef.current) observerVisa.observe(visaSectionRef.current);
    if (guideSectionRef.current) observerGuide.observe(guideSectionRef.current);
    if (faqSectionRef.current) observerFaq.observe(faqSectionRef.current);
    if (storiesSectionRef.current) observerStories.observe(storiesSectionRef.current);

    return () => {
      if (buildSectionRef.current) observerBuild.unobserve(buildSectionRef.current);
      if (visaSectionRef.current) observerVisa.unobserve(visaSectionRef.current);
      if (guideSectionRef.current) observerGuide.unobserve(guideSectionRef.current);
      if (faqSectionRef.current) observerFaq.unobserve(faqSectionRef.current);
      if (storiesSectionRef.current) observerStories.unobserve(storiesSectionRef.current);
    };
  }, []);

  const toggleFaq = (index) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  const faqData = [
    {
      question: "Can my startup sponsor employees?",
      answer: "Yes, a U.S. startup can sponsor foreign employees for work visas (such as H-1B, O-1, or L-1) once the company is legally established, has an EIN, and demonstrates valid business operations and wage capacity."
    },
    {
      question: "Do I need a certain level of funding to qualify for a startup visa?",
      answer: "It depends on the visa category. The E-2 visa requires a 'substantial' investment relative to the business, while the O-1A and EB-2 NIW focus on extraordinary achievement or national interest rather than a fixed minimum. However, having seed or VC funding strongly supports your application."
    },
    {
      question: "Can I get a Green Card through my startup?",
      answer: "Yes. Startup founders frequently obtain Green Cards through pathways such as EB-1A (Extraordinary Ability), EB-2 NIW (National Interest Waiver), or EB-1C (Multinational Executive or Manager)."
    },
    {
      question: "What happens if my visa expires before I get a Green Card?",
      answer: "Most non-immigrant startup visas (including O-1 and E-2) can be renewed or extended indefinitely. Our attorneys manage extension filings proactively to ensure uninterrupted authorization."
    },
    {
      question: "How long does the startup visa process take?",
      answer: "Timeline varies by visa category. With USCIS Premium Processing (available for O-1 and L-1 petitions), initial approvals can be secured in as little as 15 calendar days. Standard processing typically takes 2 to 6 months."
    },
    {
      question: "Can my family come with me?",
      answer: "Yes. Spouses and unmarried children under 21 can accompany the visa holder under dependent status (O-3, E-2, or L-2). Spouses of E-2 and L-1 visa holders are also eligible for work authorization in the U.S."
    }
  ];

  return (
    <div className="founders-startups-page">
      {/* Hero Section matching exact colombohurdlaw.com practice-hero specifications */}
      <section className="practice-hero-banner">
        <div className="practice-hero-container">
          <div className="practice-hero-content">
            <h1 className="practice-hero-title">
              U.S. Immigration for Founders
            </h1>
            <p className="practice-hero-description">
              Whether you're launching a new venture or scaling your business in the United States, the right visa strategy is essential. At Colombo &amp; Hurd, our experienced immigration attorneys help entrepreneurs, investors, and innovators secure U.S. visas so they can focus on building and growing their companies.
            </p>

            <ul className="hero-bullet-list">
              <li className="hero-bullet-item">
                <span className="green-check-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                </span>
                <span>Personalized strategies tailored to each investor's business goals.</span>
              </li>
              <li className="hero-bullet-item">
                <span className="green-check-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                </span>
                <span>Comprehensive assistance, from business plans to visa interviews.</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Build and Scale Your Startup Section */}
      <section className={`build-scale-section ${isBuildVisible ? 'in-view' : ''}`} ref={buildSectionRef}>
        <div className="build-scale-container">
          <div className="build-scale-grid">
            
            {/* Left Content Column */}
            <div className="build-scale-content">
              <h2 className="build-scale-title">
                Build and Scale Your Startup in the U.S. with Colombo &amp; Hurd
              </h2>
              <p className="build-scale-para animate-item delay-1">
                The United States continues to be the world's most dynamic startup hub. Founders are drawn to its diverse economy, thriving startup ecosystems in cities like Silicon Valley, New York, and Miami, and unparalleled access to venture capital and investors. The U.S. also offers a skilled workforce and regulatory frameworks that support innovation.
              </p>
              <p className="build-scale-para animate-item delay-2">
                Beyond immigration, successful expansion also requires planning for business operations. Many international founders begin by testing the market through a U.S. subsidiary, branch, or even a Professional Employer Organization (PEO) arrangement before fully setting up their company. This flexibility makes it possible to hire employees, build a local presence, and attract investors while your immigration strategy is still in progress.
              </p>
            </div>

            {/* Right Image Column */}
            <div className="build-scale-image-wrap animate-item delay-3">
              <img 
                src="/about-firm-team.jpg" 
                alt="Build and Scale Your Startup in the U.S. with Colombo &amp; Hurd" 
                className="build-scale-img" 
              />
            </div>

          </div>
        </div>
      </section>

      {/* Visa Options for Founders Section */}
      <section className={`visa-options-section ${isVisaVisible ? 'in-view' : ''}`} ref={visaSectionRef}>
        <div className="visa-options-container">
          <h2 className="visa-options-heading">Visa Options for Founders</h2>

          <div className="ways-grid">
            
            {/* Column 1: Permanent Residence (Green Card) Visas */}
            <div className="ways-column">
              <h3 className="ways-column-title">Permanent Residence (Green Card) Visas</h3>
              
              <div className="visa-item-card visa-card-delay-1">
                <Link to="/immigration/eb-1a-visa" className="visa-item-header">
                  <span className="visa-item-title">EB-1A Visa</span>
                  <div className="visa-arrow-circle">
                    <svg className="visa-arrow-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="7" y1="17" x2="17" y2="7"></line>
                      <polyline points="7 7 17 7 17 17"></polyline>
                    </svg>
                  </div>
                </Link>
                <p className="visa-item-description">
                  For individuals with extraordinary ability in science, art, education, business, or athletics
                </p>
              </div>

              <div className="visa-item-card visa-card-delay-2">
                <Link to="/immigration/eb-2-niw-visa" className="visa-item-header">
                  <span className="visa-item-title">EB-2 NIW Visa</span>
                  <div className="visa-arrow-circle">
                    <svg className="visa-arrow-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="7" y1="17" x2="17" y2="7"></line>
                      <polyline points="7 7 17 7 17 17"></polyline>
                    </svg>
                  </div>
                </Link>
                <p className="visa-item-description">
                  For advanced degree professionals whose work benefits U.S. national interest
                </p>
              </div>
            </div>

            {/* Column 2: Non-Immigrant Visas */}
            <div className="ways-column">
              <h3 className="ways-column-title">Non-Immigrant Visas</h3>

              <div className="visa-item-card visa-card-delay-3">
                <Link to="/immigration/o-1-visas" className="visa-item-header">
                  <span className="visa-item-title">O-1 Visas</span>
                  <div className="visa-arrow-circle">
                    <svg className="visa-arrow-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="7" y1="17" x2="17" y2="7"></line>
                      <polyline points="7 7 17 7 17 17"></polyline>
                    </svg>
                  </div>
                </Link>
                <p className="visa-item-description">
                  For individuals with extraordinary ability in sciences, arts, education, business, or entertainment
                </p>
              </div>

              <div className="visa-item-card visa-card-delay-4">
                <Link to="/immigration/l-1-visas" className="visa-item-header">
                  <span className="visa-item-title">L-1 Visas (L-1A &amp; L-1B)</span>
                  <div className="visa-arrow-circle">
                    <svg className="visa-arrow-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="7" y1="17" x2="17" y2="7"></line>
                      <polyline points="7 7 17 7 17 17"></polyline>
                    </svg>
                  </div>
                </Link>
                <p className="visa-item-description">
                  For intracompany transferees in managerial or specialized knowledge roles
                </p>
              </div>

              <div className="visa-item-card visa-card-delay-5">
                <Link to="/immigration/e-2-visa" className="visa-item-header">
                  <span className="visa-item-title">E-2 Visa</span>
                  <div className="visa-arrow-circle">
                    <svg className="visa-arrow-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="7" y1="17" x2="17" y2="7"></line>
                      <polyline points="7 7 17 7 17 17"></polyline>
                    </svg>
                  </div>
                </Link>
                <p className="visa-item-description">
                  For Treaty Investors
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Detailed Startup Visa Guide Section */}
      <section className={`startup-guide-section ${isGuideVisible ? 'in-view' : ''}`} ref={guideSectionRef}>
        <div className="startup-guide-container">
          <h2 className="guide-main-heading">Find the Right U.S. Visa for Your Startup</h2>

          {/* O-1A Section */}
          <div className="guide-block animate-item delay-1">
            <h3 className="guide-h3">The O-1A Extraordinary Ability Visa</h3>
            <p className="guide-p">
              The <strong>O-1A</strong> is a temporary, non-immigrant visa designed for individuals who can demonstrate extraordinary ability in the sciences, business, education, or athletics. It is especially attractive for startup founders because it avoids the H-1B lottery, offers initial approval for up to three years, and can be renewed indefinitely in one-year increments. Dependents (spouses and unmarried children under 21) may also accompany the visa holder under O-3 status.
            </p>
            <p className="guide-p">
              Qualifying evidence can include venture capital funding, patents, significant press coverage, or leadership roles in high-growth companies. With an initial stay of up to three years and the option for unlimited extensions, the O-1 offers flexibility and speed, especially with premium processing available for approvals in 15 days.
            </p>

            <h4 className="guide-h4">The O-1A Process</h4>
            <p className="guide-p">Obtaining an O-1A involves two key stages:</p>
            <ol className="guide-list guide-ol">
              <li>
                <strong>Petition Filing (Form I-129)</strong> – Submitted to U.S. Citizenship and Immigration Services (USCIS) with documentation of your extraordinary achievements.
              </li>
              <li>
                <strong>Consular Processing or Change of Status</strong> – After USCIS approval, applicants either complete the process abroad at a U.S. consulate or file to change status if already in the U.S.
              </li>
            </ol>

            <h4 className="guide-h4">Key USCIS Update for Entrepreneurs</h4>
            <p className="guide-p">
              USCIS now allows O-1 visa petitions to be filed by a company owned by the beneficiary. While applicants still cannot self-petition, a corporation or LLC they own may act as the petitioner. This change reduces reliance on outside sponsors and gives founders, entrepreneurs, and independent professionals greater control over their immigration process.
            </p>
            <p className="guide-link-note">
              <em>Learn more: <a href="#contact" className="text-inline-link btn-evaluate-profile">USCIS Updates Guidance for O-1 Visa Eligibility</a></em>
            </p>
          </div>

          {/* Callout Box 1: O-1 */}
          <div className="profile-eval-card animate-item delay-2">
            <h3 className="eval-card-title">See if you qualify for the O-1</h3>
            <p className="eval-card-subtitle">Complete our questionnaire to see if you qualify for the O-1 visa.</p>
            <a href="#contact" className="btn-evaluate-pill btn-evaluate-profile">
              EVALUATE YOUR PROFILE
            </a>
          </div>

          {/* E-2 Section */}
          <div className="guide-block animate-item delay-3">
            <h3 className="guide-h3">E-2 Treaty Investor Visa</h3>
            <p className="guide-p">
              The <strong>E-2 visa</strong> allows nationals of <strong>treaty countries</strong> to develop and direct a business in the United States. To qualify, applicants must make a "substantial" and non-marginal investment that ensures the business has the capacity to grow and generate income.
            </p>
            <p className="guide-p">
              This visa is typically valid for two to five years, depending on the treaty country. It can also be renewed indefinitely if the business continues to operate and meets the visa requirements. This makes the E-2 an attractive option for entrepreneurs who want to build or expand their companies in the U.S.
            </p>
            <p className="guide-p">
              Another major advantage of the E-2 visa is that it benefits the whole family. Spouses are eligible for work authorization, and children under 21 can accompany the investor to live and study in the United States.
            </p>

            <h4 className="guide-h4">The E-2 Process</h4>
            <ul className="guide-list guide-ul">
              <li>
                <strong>Prepare the Investment &amp; Business Plan:</strong> Show evidence of a substantial, at-risk investment in a U.S. enterprise. A strong business plan is critical.
              </li>
              <li>
                <strong>File the Application:</strong> Most applicants file directly with a U.S. consulate abroad, although a change of status may be possible from within the U.S.
              </li>
              <li>
                <strong>Consular Interview &amp; Visa Issuance:</strong> After review, the U.S. consulate will conduct an interview and, if approved, issue the visa for an initial two to five years.
              </li>
            </ul>

            <h4 className="guide-h4">Why the E-2 Visa Matters for Startups</h4>
            <p className="guide-p">
              For founders from treaty countries, the E-2 is often a highly attractive nonimmigrant visa option. It combines flexibility, renewable status, and direct involvement in business operations, making it a leading pathway for entrepreneurs building companies in the U.S.
            </p>
            <p className="guide-link-note">
              <em>Discover the full E-2 visa eligibility requirements in our guide.</em>
            </p>
          </div>

          {/* Callout Box 2: E-2 */}
          <div className="profile-eval-card animate-item delay-4">
            <h3 className="eval-card-title">Check your E-2 visa eligibility</h3>
            <p className="eval-card-subtitle">Get a free evaluation for the E-2 visa.</p>
            <a href="#contact" className="btn-evaluate-pill btn-evaluate-profile">
              EVALUATE YOUR PROFILE
            </a>
          </div>

          {/* L-1 Section */}
          <div className="guide-block animate-item delay-5">
            <h3 className="guide-h3">L-1 Visa for Executives, Managers, and Specialized Workers</h3>
            <p className="guide-p">
              The <strong>L-1 visa</strong>, also known as the intracompany transferee visa, allows foreign companies to transfer qualified employees to the United States to work in executive, managerial, or specialized knowledge roles. The U.S. entity must have a qualifying relationship with the foreign company (such as a parent, subsidiary, branch, or affiliate), and the petition must be filed by the employer on behalf of the employee.
            </p>
            <p className="guide-p">There are two types of L-1 visas:</p>
            <ul className="guide-list guide-ul">
              <li>
                <strong>L-1A Visa:</strong> For executives and managers, with a maximum stay of seven years.
              </li>
              <li>
                <strong>L-1B Visa:</strong> For specialized knowledge workers, with a maximum stay of five years.
              </li>
            </ul>
            <p className="guide-p">
              In both cases, spouses and unmarried children under 21 may accompany the visa holder, and spouses are eligible to apply for work authorization.
            </p>

            <h4 className="guide-h4">L-1 Visa Process</h4>
            <ul className="guide-list guide-ul">
              <li>
                <strong>Employer Petition (Form I-129 with L Supplement):</strong> The U.S. company files the petition with USCIS, documenting the qualifying relationship and the employee’s executive, managerial, or specialized knowledge role.
              </li>
              <li>
                <strong>USCIS Review:</strong> If approved, applicants outside the U.S. complete consular processing; those already in the U.S. may request a change of status.
              </li>
              <li>
                <strong>Visa Issuance and Entry:</strong> Once granted, the employee may begin working at the U.S. office.
              </li>
            </ul>

            <h4 className="guide-h4">Why the L-1 Matters for Startups</h4>
            <p className="guide-p">
              The L-1A is particularly valuable for startup founders who already operate a business abroad and want to establish or expand a U.S. office. It also provides a direct pathway to permanent residence through the EB-1C multinational executive or manager green card category. Unlike the E-2 visa, the L-1 does not require a treaty country relationship or a specific investment threshold, making it accessible to a wider range of entrepreneurs who want to leverage their existing foreign company to enter the U.S. market.
            </p>
            <p className="guide-p">
              Discover how the <Link to="/immigration/l-1-visas" className="text-inline-link">L-1 visa</Link> can support your company's U.S. expansion.
            </p>
            <p className="guide-note-box">
              <strong>Note – E-3 Visa for Australian Nationals:</strong> In addition to the O-1, E-2, and L-1 visas, there is also the E-3 visa, which is available exclusively to Australian citizens. The E-3 allows Australians to work in the U.S. in specialty occupations, similar to the H-1B. It is initially granted for two years and can be renewed indefinitely in two-year increments. Spouses and children under 21 may accompany the visa holder, and spouses are eligible to apply for work authorization.
            </p>
          </div>

          {/* Green Card Pathways Section */}
          <div className="guide-block animate-item delay-6">
            <h3 className="guide-h3">Green Card Pathways for Founders</h3>
            <p className="guide-p">
              For entrepreneurs who wish to make the U.S. their permanent home, several immigrant visa categories are available. These options allow founders to obtain permanent residence (a Green Card), though the process is more complex and typically involves two stages: the immigrant petition and the adjustment of status (or consular processing).
            </p>

            <ul className="guide-list guide-ul">
              <li>
                <strong><Link to="/immigration/eb-1a-visa" className="text-inline-link">EB-1A (Extraordinary Ability Green Card)</Link></strong> – Reserved for individuals at the very top of their field in business, science, education, or the arts. This category allows for self-petitioning, meaning founders do not need an employer sponsor. Processing times are often faster than other employment-based categories. Evidence can include awards, media coverage, patents, venture capital funding, or leadership roles in high-growth startups.
              </li>
              <li>
                <strong>EB-1C (Multinational Managers &amp; Executives)</strong> – For founders or executives who have been employed abroad by a qualifying company and are now moving to a U.S. office of the same organization. The U.S. entity must have been in operation for at least one year, and the petitioner must have worked for the company outside the U.S. for at least one of the past three years.
              </li>
              <li>
                <strong><Link to="/immigration/eb-2-niw-visa" className="text-inline-link">EB-2 National Interest Waiver (NIW)</Link></strong> – A flexible option for entrepreneurs who can demonstrate that their work will substantially benefit the U.S. economy, workforce, or national interest. The EB-2 NIW allows founders to self-petition without requiring a job offer or labor certification, making it especially attractive for startup leaders in fields such as technology, healthcare, renewable energy, and other areas of innovation.
              </li>
            </ul>

            <p className="guide-note-box">
              <strong>Note:</strong> Obtaining a Green Card is a multi-step process and can take a long time. However, these categories offer promising pathways for founders who want to establish permanent roots in the United States.
            </p>
          </div>

          {/* The Startup Visa Process Made Simple */}
          <div className="guide-block animate-item delay-7">
            <h3 className="guide-h3">The Startup Visa Process Made Simple</h3>
            <p className="guide-p">
              Navigating U.S. immigration can feel overwhelming, but with Colombo &amp; Hurd the process becomes clear and manageable:
            </p>

            <ul className="guide-steps-list">
              <li>
                <strong>Step 1: Determine Eligibility</strong> – We review your background, business plan, and goals to identify the visa category that best fits your situation.
              </li>
              <li>
                <strong>Step 2: Prepare Documentation</strong> – Our attorneys gather and organize strong evidence, such as funding, press, patents, or executive roles, to build a compelling application.
              </li>
              <li>
                <strong>Step 3: File the Petition</strong> – We submit all required forms and supporting documents to USCIS, carefully managing deadlines, fees, compliance requirements.
              </li>
              <li>
                <strong>Step 4: Stay Compliant</strong> – Once your visa is approved, we guide you through renewals, extensions, or a transition to permanent residency so your business can continue to grow without interruption.
              </li>
            </ul>
          </div>

          {/* The Colombo & Hurd Approach */}
          <div className="guide-block animate-item delay-8">
            <h3 className="guide-h3">The Colombo &amp; Hurd Approach</h3>
            <p className="guide-p">
              At Colombo &amp; Hurd we begin by strategizing a tailored plan for your business. We then prepare your case with the strongest possible evidence, file efficiently and accurately, and work with you to win approval. Beyond securing a visa, we remain partners as your company grows and your immigration needs evolve.
            </p>
            <p className="guide-p">
              Our mission is to empower professionals and investors to achieve their immigration dreams in the United States. With an unwavering commitment to excellence, integrity, and client success, we deliver life-changing results, one professional, one family, and one case at a time.
            </p>
          </div>

        </div>
      </section>

      {/* Frequently Asked Questions Section */}
      <section className={`faq-section ${isFaqVisible ? 'in-view' : ''}`} ref={faqSectionRef}>
        <div className="faq-container">
          <h2 className="faq-main-heading">Frequently Asked Questions</h2>

          <div className="faq-accordion-list" onMouseLeave={() => setOpenFaqIndex(null)}>
            {faqData.map((item, idx) => (
              <div 
                key={idx} 
                className={`faq-accordion-item faq-card-delay-${(idx % 4) + 1} ${openFaqIndex === idx ? 'is-open' : ''}`}
                onMouseEnter={() => setOpenFaqIndex(idx)}
              >
                <button 
                  className="faq-question-btn" 
                  onClick={() => toggleFaq(idx)}
                  aria-expanded={openFaqIndex === idx}
                >
                  <span className="faq-question-text">{item.question}</span>
                  <div className="faq-icon-wrapper">
                    <svg className="faq-chevron-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="6 9 12 15 18 9"></polyline>
                    </svg>
                  </div>
                </button>

                <div className="faq-answer-wrapper">
                  <div className="faq-answer-content">
                    <p className="faq-answer-text">{item.answer}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <p className="faq-footer-note">
            If you'd like to discuss your options and start building your company's future in the United States, we offer a free evaluation <a href="#contact" className="faq-here-link btn-evaluate-profile">here</a>.
          </p>
        </div>
      </section>

      {/* Entrepreneurship in Action: Client Success Stories Section */}
      <section className={`client-success-stories-section ${isStoriesVisible ? 'in-view' : ''}`} ref={storiesSectionRef}>
        <div className="client-success-stories-container">
          <h2 className="stories-main-heading">
            Entrepreneurship in Action: Client Success Stories
          </h2>

          <div className="story-block story-delay-1">
            <h3 className="story-title">
              E-2 Visa Approval for German Investor in Florida Media Company
            </h3>
            <p className="story-text">
              From Frankfurt to Florida, a <strong>German entrepreneur and his family</strong> achieved E-2 visa approval in 2025 to establish a media company dedicated to space exploration. His digital platform, with more than 226,000 followers and 41 million views, has become a trusted global source for aerospace education and live event coverage. The client's substantial investment, combined with full ownership and active management, satisfied treaty investor requirements. With approval granted, he is now expanding his creative enterprise from Florida to a broader U.S. audience.
            </p>
          </div>

          <div className="story-block story-delay-2">
            <h3 className="story-title">
              EB-2 NIW Approval for Canadian Entrepreneur Driving Small Business Growth
            </h3>
            <p className="story-text">
              A <strong>Canadian business consultant</strong> business strategy consultant secured EB-2 National Interest Waiver approval on August 19, 2025, opening the door to expand her proven framework for strengthening small and medium-sized enterprises. Over nearly twenty years, she has driven revenue growth of more than 600 percent, earned national awards for entrepreneurship, and guided companies through major transitions. Colombo &amp; Hurd attorneys reframed her petition to emphasize nationwide economic benefits, overcoming USCIS concerns about scope. With approval in place, she is preparing to establish a consulting office in North Carolina, where her methodology will support job creation and resilient business growth across industries.
            </p>
          </div>

          <div className="story-block story-delay-3">
            <h3 className="story-title">
              O-1A Approval: Expanding an International Legal Venture to the U.S.
            </h3>
            <p className="story-text">
              The O-1A visa is available to entrepreneurs and founders across many industries. If you're building something innovative and want to bring your work to the United States, Colombo &amp; Hurd can help you explore this pathway. We have secured O-1 visa approvals for a wide range of professions, including this attorney seeking to grow a global legal practice. Our client, an accomplished <strong>Russian attorney</strong> specializing in cross-border litigation and arbitration secured an O-1A visa approval in July 2025. His work connects multinational corporations and sovereign entities to effective dispute resolution strategies across jurisdictions. Senior Immigration Attorney Mandy Nease, a former USCIS officer, led the strategy, presenting evidence of his leadership at a premier international law firm, original contributions to complex cases, published insights, media recognition, and top-tier compensation. With premium processing and thorough consular preparation, both he and his spouse were granted visas, paving the way to expand his entrepreneurial legal services and support global clients from a U.S. base.
            </p>
          </div>

        </div>
      </section>

      {/* Bottom CTA Banner Section */}
      <BottomCtaBanner />

    </div>
  );
}
