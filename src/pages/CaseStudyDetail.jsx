import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { caseStudiesDetailMap } from '../data/caseStudiesData';
import BottomCtaBanner from '../components/BottomCtaBanner';
import './CaseStudyDetail.css';

export default function CaseStudyDetail() {
  const { caseId } = useParams();

  // Retrieve case details or fallback to default EB-2 NIW Economist
  const caseData = caseStudiesDetailMap[caseId] || caseStudiesDetailMap['eb-2-niw-economist'];

  return (
    <div className="case-detail-page">
      <div className="case-detail-container">
        
        {/* Main Case Study Title */}
        <h1 className="case-detail-main-title">
          {caseData.title}
        </h1>

        {/* 2-Column Detail Grid */}
        <div className="case-detail-grid">
          
          {/* Left Column: Metadata, Role & Narrative Paragraphs */}
          <div className="case-detail-left-col">
            
            {/* Country Flag & Name */}
            <div className="case-country-header">
              <span className="case-flag-icon">{caseData.flag}</span>
              <span className="case-country-name">{caseData.country}</span>
            </div>

            {/* Role Subtitle */}
            <h2 className="case-role-subtitle">{caseData.role}</h2>

            {/* Body Paragraphs */}
            <p className="case-detail-p">
              Colombo &amp; Hurd secured approval of an <strong>{caseData.p1BoldText || 'EB-2 National Interest Waiver (NIW)'}</strong> petition for an economist from South Africa whose work focuses on opening doors to employment for people who face barriers to accessing workforce participation. The petition was approved after the legal team responded to a Request for Evidence (RFE) from USCIS.
            </p>

            <p className="case-detail-p">
              Across the United States, many people struggle to enter or stay in the workforce. Economically disadvantaged individuals, underrepresented groups, and survivors of domestic abuse often meet obstacles that keep them from steady work and financial stability. When more people can take part in the workforce, the benefits reach past any single family and strengthen the broader U.S. economy.
            </p>

            <p className="case-detail-p">
              The client's endeavor turns years of economic and financial expertise toward that problem, building practical ways to connect overlooked workers to jobs. Senior Attorney <strong>Jason Qiu</strong> led the initial petition, and Senior Attorney <strong>Nizar Kafrouni</strong> led the RFE response that secured approval.
            </p>

            {/* Evaluate My Profile CTA Button */}
            <div className="case-detail-cta-wrapper">
              <a href="#contact" className="btn-evaluate-profile">
                EVALUATE MY PROFILE
              </a>
            </div>

          </div>

          {/* Right Column: Featured Image Graphic */}
          <div className="case-detail-right-col">
            <div className="case-detail-image-box">
              <img 
                src={caseData.image} 
                alt={caseData.title} 
                className="case-detail-img" 
              />
            </div>
          </div>

        </div>

      </div>

      {/* Two Decades Turning Economic Insight Into Opportunity Section */}
      <section className="case-insight-section">
        <div className="case-insight-container">
          
          <h2 className="case-insight-title">
            Two Decades Turning Economic Insight Into Opportunity
          </h2>

          <div className="case-insight-grid">
            
            {/* Left Column: Visa Category Subtitle & I-797 Approval Notice Image */}
            <div className="insight-left-col">
              <span className="visa-category-label">
                {caseData.category || 'EB-2 NIW Visa'}
              </span>
              <div className="i797-document-box">
                <img 
                  src="/i797-approval-notice.jpg" 
                  alt="USCIS Form I-797 Notice of Action Approval Letter" 
                  className="i797-doc-img" 
                />
              </div>
            </div>

            {/* Right Column: Narrative Text */}
            <div className="insight-right-col">
              <p className="insight-p">
                The client holds a bachelor's degree in economics and has more than 20 years of experience across financial management, business analysis, and private-sector operations. Throughout his career, he has worked at the intersection of business, finance, and economic decision-making.
              </p>

              <p className="insight-p">
                His proposed work builds on that experience by focusing on the link between steady employment and financial stability. In particular, he plans to address barriers that can make it harder for economically disadvantaged individuals, underrepresented groups, and survivors of domestic abuse to enter and remain in the workforce.
              </p>

              <p className="insight-p">
                In the United States, the client plans to build supportive-employment frameworks that connect underserved workers with jobs, training, and other resources that can help them achieve greater financial stability. His proposed work draws on more than two decades of experience in economics, finance, business analysis, and private-sector operations.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* Narrative & Case Technical Breakdown Sections */}
      <section className="case-narrative-breakdown">
        <div className="case-narrative-container">
          
          {/* Section: The Challenge */}
          <div className="narrative-step-block">
            <span className="step-prelabel">The Challenge</span>
            <h2 className="step-heading">
              Establishing National Importance for a Focused Endeavor
            </h2>
            <p className="step-p">
              While the client's work carries a clear social benefit, the petition focused on demonstrating that its effects reach beyond the individuals directly served by the client's work, all the way to the broader U.S. workforce and economy as a whole. That meant tying the endeavor to concrete national priorities, such as expanding workforce participation, strengthening economic security, and supporting underserved populations, and making the economic case unmistakable.
            </p>
            <p className="step-p">
              When USCIS issued an RFE, it requested more details on the national importance of the endeavor, specifically on how its impact would reach beyond the client's immediate work and produce broader economic effects across the country.
            </p>
          </div>

          {/* Section: Strategic Response */}
          <div className="narrative-step-block">
            <span className="step-prelabel">Strategic Response</span>
            <h2 className="step-heading">
              Connecting the Endeavor to National Economic Priorities
            </h2>
            <p className="step-p">
              To meet that challenge, the response tied the client's work to established federal efforts to bring underserved workers into the labor market, such as the Department of Labor's YouthBuild program and the Adult and Dislocated Worker Program under the Workforce Innovation and Opportunity Act (WIOA). The client's frameworks reinforce those same national goals across industries important to the U.S. economy.
            </p>
            <p className="step-p">
              The response also made the economic case concrete. It showed how the client's work targets costly, nationwide problems: high employee turnover, hiring mismatches, and the reliance on public assistance that follows when people cannot find or keep steady work. Reducing those inefficiencies benefits employers, workers, and the broader economy at once. A more detailed implementation plan and letters of support from the business community, including one from a chamber of commerce, showed how the frameworks would work in practice and why businesses see a need for them.
            </p>
          </div>

          {/* Section: The Result */}
          <div className="narrative-step-block">
            <span className="step-prelabel">The Result</span>
            <h2 className="step-heading">
              EB-2 NIW Petition Approved After a Successful RFE Response
            </h2>
            <p className="step-p">
              Following a successful response to the RFE, USCIS approved the client's EB-2 NIW petition. The approval allows him to move forward in the green card process and in his plans to apply his economic experience to expanding employment opportunities in the United States.
            </p>
          </div>

          {/* Section: Case Overview Table */}
          <div className="case-overview-table-wrapper">
            <span className="step-prelabel">Case Overview</span>
            
            <div className="overview-table-box">
              <table className="case-overview-table">
                <thead>
                  <tr>
                    <th>Category</th>
                    <th>Details</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="col-label">Visa Classification</td>
                    <td>EB-2 National Interest Waiver (NIW)</td>
                  </tr>
                  <tr>
                    <td className="col-label">Nationality</td>
                    <td>{caseData.country || 'South Africa'}</td>
                  </tr>
                  <tr>
                    <td className="col-label">Professional Field</td>
                    <td>{caseData.role || 'Economics'}</td>
                  </tr>
                  <tr>
                    <td className="col-label">Education</td>
                    <td>Bachelor's Degree in Economics</td>
                  </tr>
                  <tr>
                    <td className="col-label">Request for Evidence (RFE)</td>
                    <td>Yes</td>
                  </tr>
                  <tr>
                    <td className="col-label">Attorneys</td>
                    <td>Senior Attorney Jason Qiu and Senior Attorney Nizar Kafrouni</td>
                  </tr>
                  <tr>
                    <td className="col-label">Outcome</td>
                    <td>I-140 petition approved</td>
                  </tr>
                  <tr>
                    <td className="col-label">Date of Approval</td>
                    <td>July 22, 2026</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Section: Attorney Perspective */}
          <div className="attorney-perspective-wrapper">
            <div className="perspective-badge-tab">
              Attorney Perspective
            </div>

            <div className="perspective-card-box">
              <div className="perspective-card-grid">
                
                {/* Left Column: Attorney Photo Card */}
                <div className="attorney-profile-mini-card">
                  <div className="mini-photo-wrapper">
                    <img 
                      src="/attorney-jason-qiu.jpg" 
                      alt="Senior Attorney Jason Qiu" 
                      className="mini-attorney-img" 
                    />
                    <Link to="/our-people/jason-qiu" className="mini-arrow-btn" title="View Attorney Profile">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="7" y1="17" x2="17" y2="7"></line>
                        <polyline points="7 7 17 7 17 17"></polyline>
                      </svg>
                    </Link>
                  </div>
                  <h4 className="mini-attorney-name">Jason Qiu</h4>
                  <span className="mini-attorney-role">Senior Attorney</span>
                </div>

                {/* Right Column: Quote & CTA Button */}
                <div className="attorney-quote-col">
                  <blockquote className="attorney-quote-text">
                    "This case is a good example that a successful proposed endeavor doesn't have to create thousands of jobs to have national importance. EB-2 NIW petitioners can be successful by demonstrating how their prospective work has a real potential to lead to the employment of U.S. workers and clearly connects to existing national priorities."
                  </blockquote>

                  <a href="#contact" className="btn-evaluate-profile">
                    EVALUATE MY PROFILE
                  </a>
                </div>

              </div>
            </div>
          </div>

          {/* Footnote Legal Disclaimer Paragraph */}
          <p className="case-legal-disclaimer">
            This case was handled by Senior Attorney Jason Qiu (Initial Filing) and Senior Attorney Nizar Kafrouni (RFE Response) of Colombo &amp; Hurd, a U.S. immigration law firm specializing in employment-based visas including EB-2 NIW and EB-1A petitions. The firm has secured over 10,000 successful visa and green card approvals for clients from more than 100 countries, including more than 2,500 approvals in EB-2 NIW and EB-1A categories since 2023.
          </p>

        </div>
      </section>

      {/* Imported Bottom CTA Banner from Home Page */}
      <BottomCtaBanner />

    </div>
  );
}
