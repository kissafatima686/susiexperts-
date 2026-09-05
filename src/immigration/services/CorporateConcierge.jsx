import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import BottomCtaBanner from '../../components/BottomCtaBanner';
import './CorporateConcierge.css';

export default function CorporateConcierge() {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.05 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => {
      if (sectionRef.current) observer.unobserve(sectionRef.current);
    };
  }, []);

  return (
    <div className="corporate-concierge-page">
      {/* Hero Section matching exact colombohurdlaw.com practice-hero specifications */}
      <section className="practice-hero-banner">
        <div className="practice-hero-container">
          <div className="practice-hero-content">
            <h1 className="practice-hero-title">
              Corporate Concierge Immigration Services
            </h1>
          </div>
        </div>
      </section>

      {/* Main Narrative Section */}
      <section className={`corporate-narrative-section ${isVisible ? 'in-view' : ''}`} ref={sectionRef}>
        <div className="corporate-narrative-container">

          <h2 className="corporate-main-heading">
            Comprehensive Corporate Immigration
          </h2>

          <p className="corporate-p corp-delay-1">
            For global corporations establishing or expanding operations in the United States, immigration is no longer a matter of simply securing work visas. It is a strategic necessity that touches every level of the business, from the C-suite to essential technical staff, and it carries with it reputational, operational, and financial risks that demand more than routine legal services. At Colombo &amp; Hurd, we provide a comprehensive immigration platform for corporations that require not only precision and speed, but also protection from the kinds of crises that can derail an entire enterprise.
          </p>
          <p className="corporate-p corp-delay-2">
            Our Corporate Concierge Immigration practice is designed to give companies peace of mind. We take full ownership of the immigration process so that business leaders can focus on growth, innovation, and investment, secure in the knowledge that their mobility strategy has been planned, executed, and safeguarded at the highest level.
          </p>

          <div className="corporate-block corp-delay-3">
            <h3 className="corporate-h3">A Different Level of Representation</h3>
            <p className="corporate-p">
              Traditional employment-based immigration services often treat cases in isolation (an H-1B here, an L-1 there), without considering the broader corporate strategy, the impact on families, or the reputational risks when things go wrong. This piecemeal approach may suffice for routine filings, but it is inadequate for companies whose global expansion depends on seamless mobility of leadership and talent.
            </p>
            <p className="corporate-p">
              Colombo &amp; Hurd approaches corporate immigration as a holistic system. Every decision is made in the context of the company’s long-term growth, its public profile, and the well-being of the individuals and families involved. We align short-term visa needs with permanent residency pathways, anticipate government concerns before they arise, and ensure that every filing is part of an integrated strategy that minimizes both delays and exposure.
            </p>
          </div>

          <div className="corporate-block corp-delay-4">
            <h3 className="corporate-h3">Strategic Planning and Readiness</h3>
            <p className="corporate-p">
              Our process begins with a comprehensive assessment of the company’s objectives and its anticipated mobility needs. From this foundation we develop a strategic roadmap that addresses immediate requirements, such as securing the right mix of nonimmigrant visas to facilitate near-term assignments, while also laying out a path toward permanent residency for those employees critical to the organization’s long-term U.S. operations.
            </p>
            <p className="corporate-p">
              We do not simply react to government requirements; we anticipate them. This includes evaluating which consular posts are best suited for particular applicants, sequencing interviews to avoid processing bottlenecks, and preparing families for the transition so that relocation does not create instability. Every aspect of the plan is designed to remove immigration as a potential obstacle to business momentum, instead positioning it as an opportunity for growth and mobility.
            </p>
          </div>

          <div className="corporate-block corp-delay-5">
            <h3 className="corporate-h3">High-Level Casework with Dedicated Support</h3>
            <p className="corporate-p">
              Once the plan is in place, we execute with the attentiveness of a dedicated in-house team. Each corporate client is assigned senior attorneys and a support pod that manages all aspects of preparation, filing, and monitoring. Our attorneys conduct direct sessions with employees and executives, ensuring that petitions and applications meet the legal standards while also conveying compelling narratives aligned with adjudicator expectations.
            </p>
            <p className="corporate-p">
              We combine this individualized attention with technology that provides full transparency for corporate stakeholders. Our proprietary CH Wizard case management system gives HR leaders and in-house counsel real-time visibility into case status, alerts, and compliance tracking. This combination of high-touch service and cutting-edge infrastructure means companies can mobilize talent with confidence, free from the inefficiencies and uncertainty that too often characterize the immigration process.
            </p>
          </div>

          <div className="corporate-block corp-delay-6">
            <h3 className="corporate-h3">Compliance and Assurance</h3>
            <p className="corporate-p">
              In today’s enforcement climate, compliance failures can cause the greatest damage to corporate reputation and investor confidence. The collapse of major corporate visa programs under government scrutiny has shown what is at stake. Companies that approach immigration casually risk denials, delays, and the perception that they have disregarded U.S. law.
            </p>
            <p className="corporate-p">
              At Colombo &amp; Hurd, compliance is treated as a core pillar, not an afterthought. Our attorneys design frameworks that embed immigration compliance into the company’s operations, ensuring readiness for government oversight at all times. We guide corporations through I-9 verification, E-Verify monitoring, public access file maintenance, and Department of Labor obligations. We conduct rigorous mock audits and site visit simulations so that when federal officers arrive, the company is prepared to demonstrate best-in-class practices.
            </p>
            <p className="corporate-p">
              This level of preparation provides legal security in addition to reputational assurance. For companies wary of becoming the next public example of failed compliance, Colombo &amp; Hurd offers a shield of credibility and readiness that can only come from decades of experience at the highest levels of government and private practice.
            </p>
          </div>

          <div className="corporate-block corp-delay-7">
            <h3 className="corporate-h3">Advocacy and Government Relations</h3>
            <p className="corporate-p">
              Even the best-designed programs face unexpected challenges. What distinguishes Colombo &amp; Hurd is our ability to advocate effectively when those challenges arise. We maintain longstanding liaison channels with U.S. Citizenship and Immigration Services, the Department of State, and the Department of Labor, allowing us to resolve issues before they escalate. Our attorneys routinely engage the USCIS Ombudsman’s office and, when necessary, leverage congressional relationships to expedite resolution of cases that have become trapped in administrative inertia.
            </p>
            <p className="corporate-p">
              When consular posts place cases into extended security checks or administrative processing, we design escalation strategies tailored to the circumstances. When sudden denials or regulatory changes threaten critical business plans, we mobilize rapid-response teams to intervene immediately.
            </p>
            <p className="corporate-p">
              And when advocacy is not enough, we litigate. Our Federal Litigation practice, led by a former Assistant Director of the Department of Justice’s Office of Immigration Litigation, has the capability to bring a level of protection few immigration firms can credibly provide, and it ensures that corporations never face government overreach or delay without a strong defense.
            </p>
          </div>

          <div className="corporate-block corp-delay-8">
            <h3 className="corporate-h3">Education and Preparation for Stakeholders</h3>
            <p className="corporate-p">
              Immigration risk is not borne by attorneys alone; it is shared by executives, HR professionals, and employees. For this reason, Colombo &amp; Hurd invests in education that empowers corporate stakeholders to act with knowledge and confidence.
            </p>
            <p className="corporate-p">
              Through our CH University platform, we deliver digital workshops and recorded briefings that prepare teams for their roles in the immigration process. Executives and employees participate in mock consular interviews, port-of-entry preparation sessions, and training modules on compliance responsibilities. HR teams receive detailed guidance on policy shifts, visa bulletin changes, and adjudication trends so they can align internal planning with external realities.
            </p>
            <p className="corporate-p">
              By equipping every level of the organization with the right knowledge, we reduce risk, build resilience, and foster a culture of compliance that supports corporate growth.
            </p>
          </div>

          <div className="corporate-block corp-delay-9">
            <h3 className="corporate-h3">The Colombo &amp; Hurd Advantage</h3>
            <p className="corporate-p">
              Colombo &amp; Hurd is a partner in safeguarding corporate immigration strategies. Our firm has been built over more than two decades to serve global businesses that cannot afford missteps. With over 30 attorneys, many of whom have served inside government agencies, and a staff of more than 450 professionals worldwide, we offer both scale and sophistication.
            </p>
            <p className="corporate-p">
              Our reputation is grounded in results: thousands of approvals, recognition from Martindale-Hubbell with the highest AV Preeminent rating, and a consistent record of resolving the most complex and high-stakes immigration matters. We combine this legal excellence with the ethos of a firm founded by immigrants, committed to changing lives and empowering businesses through lawful mobility.
            </p>
            <p className="corporate-p">
              For corporations concerned about heightened government scrutiny, we provide the assurance that immigration will not become a liability. Instead, it will become an asset, managed with foresight, executed with precision, and defended with unwavering advocacy.
            </p>
          </div>

          <div className="corporate-block corp-delay-10">
            <h3 className="corporate-h3">Begin the Conversation</h3>
            <p className="corporate-p">
              Immigration should never be the reason a corporate strategy falters. With Colombo &amp; Hurd as your partner, every aspect of your corporate mobility program, from planning and execution to compliance and government relations, is fully protected.
            </p>

            {/* Gray Email Contact Callout Box */}
            <div className="corporate-email-card">
              <p className="email-card-text">
                To learn more about our Corporate Concierge Immigration Services, contact us directly at:
              </p>
              <a href="mailto:corporateconcierge@colombohurd.com" className="email-card-link">
                corporateconcierge@colombohurd.com
              </a>
            </div>

            <p className="corporate-p">
              We invite you to share the specific details of your company’s needs, and one of our senior team members will respond promptly to begin developing a customized strategy.
            </p>
          </div>

        </div>
      </section>

      {/* Bottom CTA Banner Section */}
      <BottomCtaBanner />

    </div>
  );
}
