import React, { useEffect, useRef, useState } from 'react';
import RecognitionSection from '../components/RecognitionSection';
import BottomCtaBanner from '../components/BottomCtaBanner';
import './AboutUs.css';

export default function AboutUs() {
  const valuesRef = useRef(null);
  const [isValuesVisible, setIsValuesVisible] = useState(false);

  useEffect(() => {
    const observerValues = new IntersectionObserver(([entry]) => {
      setIsValuesVisible(entry.isIntersecting);
    }, { threshold: 0.1 });

    if (valuesRef.current) observerValues.observe(valuesRef.current);

    return () => {
      if (valuesRef.current) observerValues.unobserve(valuesRef.current);
    };
  }, []);

  return (
    <div className="about-us-page">
      
      {/* About Us Hero Banner */}
      <section className="about-hero-banner">
        {/* Giant Monogram Graphic Background Overlay */}
        <div className="about-hero-graphic" aria-hidden="true">
          CH
        </div>

        <div className="about-hero-container">
          <div className="about-hero-content">
            
            <h1 className="about-pretitle">About Colombo &amp; Hurd</h1>
            
            <h2 className="about-maintitle">
              Immigration Law for Decisions That Shape Your Future
            </h2>

            <p className="about-hero-paragraph">
              At Colombo &amp; Hurd, we help accomplished professionals, founders, and entrepreneurs build their future in the United States. At this level, immigration is not just paperwork; it's consequential, shaping careers, companies, and families for decades to come. Behind every petition is a person making an important decision about their future. We understand what is at stake, and we approach each case with care, responsibility, and a genuine respect for the trust placed in us.
            </p>

            <p className="about-hero-paragraph">
              With over two decades of experience, our work is strengthened by firm-wide collaboration and informed by a practical understanding of how employment-based and investor-based immigration decisions are actually made. Every day, we guide individuals whose work, and lives, extend far beyond a single filing.
            </p>

            <div className="about-hero-cta">
              <a href="#contact" className="btn-about-cta">
                SEE HOW WE CAN HELP
              </a>
            </div>

          </div>
        </div>
      </section>

      {/* Linked Recognition Section from Home Page */}
      <RecognitionSection />

      {/* Main Narrative Content Sections */}
      <section className="about-main-narrative">
        <div className="about-narrative-container">
          
          {/* Section 1: Who We Are And How We Approach Immigration Law */}
          <div className="narrative-block">
            <h2 className="narrative-heading">
              Who We Are And How We Approach Immigration Law
            </h2>

            <p className="narrative-p">
              Founded in 2006, Colombo &amp; Hurd has grown into a global law firm of more than 400 professionals, including over 35 U.S. immigration attorneys. We represent clients from over 100 countries and advise on high-skilled, employment-based immigration pathways, including self-sponsored options like EB-2 National Interest Waiver (NIW) and EB-1A, as well as investor visa pathways.
            </p>

            <p className="narrative-p">
              As a firm built by immigrants, we bring lived experience to this work. Many of our attorneys and team members have personally navigated the immigration system themselves. That experience shapes how we communicate and how we guide clients through decisions that carry both emotional and legal weight.
            </p>

            <p className="narrative-p">
              Colombo &amp; Hurd has been recognized in the 2026 edition of Chambers USA, widely regarded as one of the legal industry's leading ranking publications. Our firm has earned the AV&reg; Preeminent rating from Martindale-Hubbell, the highest distinction for legal ability and ethical standards, along with an A+ rating from the Better Business Bureau. Our attorneys are frequently featured in national media as trusted voices on immigration law and policy.
            </p>

            <p className="narrative-p">
              Our work is defined by disciplined analysis, collective strategic judgment, and years of focused practice in high-skilled immigration. Experience is shared across the firm, continuously refined, and brought to each case with care.
            </p>
          </div>

          {/* Feature Image Banner */}
          <div className="narrative-image-banner">
            <img 
              src="/about-firm-team.jpg" 
              alt="Colombo &amp; Hurd Law Firm Team and Practice" 
              className="narrative-img" 
            />
          </div>

          {/* Section 2: Immigration Law Practiced with Judgment and Accountability */}
          <div className="narrative-block">
            <h2 className="narrative-heading">
              Immigration Law Practiced with Judgment and Accountability
            </h2>

            <p className="narrative-p">
              High-skilled immigration requires careful preparation, strong positioning, and a clear understanding of how cases are evaluated. Successful outcomes depend on how evidence is developed, how records are structured, and how current standards are applied.
            </p>

            <p className="narrative-p">
              With decades of experience handling high-skilled and investor immigration cases at scale, we have visibility into how adjudication trends evolve: where expectations are increasing, how interpretations shift, and which types of work are gaining attention.
            </p>

            <p className="narrative-p">
              That insight allows us to evaluate each client's background in light of current priorities and structure their case appropriately so their experience, impact, and trajectory align with what adjudicating officers are looking for.
            </p>

            <p className="narrative-p">
              Our clients work directly with attorneys who remain deeply involved throughout the entire process. We explain decisions in context. We discuss risks and considerations honestly. And we adjust strategy when facts, timing, or review standards change.
            </p>

            <p className="narrative-p">
              We prepare cases to meet rigorous USCIS review standards and guide our clients with the clarity needed to move forward, even as policies, priorities, and adjudication trends evolve.
            </p>
          </div>

        </div>
      </section>

      {/* Values That Guide Our Work Section (Bottom-to-Top Scroll Animation) */}
      <section className={`about-values-section ${isValuesVisible ? 'in-view' : ''}`} ref={valuesRef}>
        <div className="about-values-container">
          
          <h2 className="values-main-heading">Values That Guide Our Work</h2>

          <div className="values-list-wrapper">
            
            {/* Value 1: Integrity */}
            <div className="value-item-card value-card-delay-1">
              <h3 className="value-card-title">Integrity</h3>
              <p className="value-card-text">
                We hold ourselves to the highest ethical standards. When decisions carry long-term impact, it is our responsibility to prepare thoroughly, explain risk honestly, and stand behind the work. That commitment to clarity, accountability, and disciplined preparation guides every case we take on.
              </p>
            </div>

            {/* Value 2: Excellence */}
            <div className="value-item-card value-card-delay-2">
              <h3 className="value-card-title">Excellence</h3>
              <p className="value-card-text">
                For us, excellence is disciplined preparation. Every petition, evidentiary strategy, and recommendation reflects careful analysis of current standards, emerging trends, and the specific profile in front of us. We are deeply invested in staying ahead of how immigration law is interpreted, applied, and enforced in practice.
              </p>
            </div>

            {/* Value 3: Foresight */}
            <div className="value-item-card value-card-delay-3">
              <h3 className="value-card-title">Foresight</h3>
              <p className="value-card-text">
                Our attorneys actively monitor outcomes across thousands of employment-based cases and share insight firm-wide. This ensures our case preparation and recommendations reflect how adjudication standards are being applied now and helps clients benefit from a collective, up-to-date understanding of review patterns.
              </p>
            </div>

            {/* Value 4: Teamwork */}
            <div className="value-item-card value-card-delay-4">
              <h3 className="value-card-title">Teamwork</h3>
              <p className="value-card-text">
                Our work is collaborative by design. Attorneys regularly share insight across cases, practice areas, and stages of review, so complex questions are examined from multiple perspectives before decisions are made.
              </p>
              <p className="value-card-text">
                Each case benefits from the collective experience of the firm, strengthening strategy and reducing avoidable risk for our clients.
              </p>
            </div>

            {/* Value 5: Commitment */}
            <div className="value-item-card value-card-delay-5">
              <h3 className="value-card-title">Commitment</h3>
              <p className="value-card-text">
                We take responsibility for how each petition is prepared and handled. Our clients rely on us for thoughtful, measured guidance when decisions carry significant weight.
              </p>
              <p className="value-card-text">
                As standards evolve or additional review is required, we remain engaged, prepared, and accountable. This commitment is reflected in the rigor of our preparation, the persistence with which we address challenges, and the care with which we guide clients through complex decisions over time.
              </p>
            </div>

            {/* Value 6: Communication */}
            <div className="value-item-card value-card-delay-6">
              <h3 className="value-card-title">Communication</h3>
              <p className="value-card-text">
                Clear, proactive communication is foundational to how we work. We are available throughout what can be a complex process, ensuring clients feel informed and supported at every stage.
              </p>
              <p className="value-card-text">
                We help clients understand not only the next step, but the reasoning behind each decision. Questions are answered with context, and expectations are set early, revisited as circumstances evolve, and adjusted with full transparency.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Experience Built on Depth, Culture & Services Section */}
      <section className="about-depth-section">
        <div className="about-depth-container">
          
          {/* Section: Experience Built on Depth and Results */}
          <div className="narrative-block">
            <h2 className="narrative-heading">
              Experience Built on Depth and Results
            </h2>

            <p className="narrative-p">
              With more than 20 years of experience in immigration law, our attorneys combine deep legal knowledge with practical insight to guide clients through complex, high-stakes matters. Our track record includes:
            </p>

            <ul className="track-record-list">
              <li>
                Over <a href="/#cases" className="track-link">10,000 approvals</a> across visa and green card categories
              </li>
              <li>
                More than 2,500 EB-2 NIW and EB-1A petitions approved since 2023 alone
              </li>
              <li>
                A 100% approval rate for EB-5 visas
              </li>
              <li>
                Clients represented from over 100 countries
              </li>
            </ul>
          </div>

          {/* Section: A Culture Shaped by Responsibility and Care */}
          <div className="narrative-block">
            <h2 className="narrative-heading">
              A Culture Shaped by Responsibility and Care
            </h2>

            <p className="narrative-p">
              Colombo &amp; Hurd was built by immigrants, and that foundation continues to shape how we practice law. We understand the weight of uncertainty, the cost of delay, and what approval can mean for a family.
            </p>

            <p className="narrative-p">
              Our culture is collaborative and deliberate. Cases are approached as team efforts, drawing on the collective insight of attorneys, former government professionals, and experienced staff so that clients benefit not just from expertise, but from shared judgment and accountability.
            </p>

            <p className="narrative-p">
              We embrace innovation where it improves clarity, and precision where it strengthens outcomes.
            </p>

            <p className="narrative-p">
              Most importantly, we see immigration as stewardship, not a transaction: a responsibility to guide, to advocate, and to stand alongside clients as circumstances shift and decisions unfold.
            </p>
          </div>

          {/* Section: Our Immigration Law Services */}
          <div className="narrative-block">
            <h2 className="narrative-heading">
              Our Immigration Law Services
            </h2>

            <p className="narrative-p">
              We provide comprehensive immigration representation for professionals, entrepreneurs, investors, and families. We specialize in self-sponsored and employment-based pathways, including the EB-2 National Interest Waiver (NIW) and EB-1A for individuals with extraordinary ability, where success is driven by preparation, evidence, and strategic judgment.
            </p>
          </div>

        </div>
      </section>

      {/* Linked Bottom CTA Banner from Home Page */}
      <BottomCtaBanner />

    </div>
  );
}
