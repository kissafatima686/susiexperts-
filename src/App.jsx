import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import OurPeople from './pages/OurPeople';
import AttorneyProfile from './pages/AttorneyProfile';
import ImmigrationServicePage from './immigration/ImmigrationServicePage';
import BusinessLawers from './immigration/services/BusinessLawers';
import InvestorLawyers from './immigration/services/InvestorLawyers';
import FoundersStartups from './immigration/services/FoundersStartups';
import CorporateConcierge from './immigration/services/CorporateConcierge';
import FederalLitigation from './immigration/services/FederalLitigation';
import Eb1aVisa from './immigration/residence/Eb1aVisa';
import Eb1bVisa from './immigration/residence/Eb1bVisa';
import Eb2NiwVisa from './immigration/residence/Eb2NiwVisa';
import Eb5Visa from './immigration/residence/Eb5Visa';
import O1aVisa from './immigration/nonimmigrant/O1aVisa';
import L1Visa from './immigration/nonimmigrant/L1Visa';
import E1Visa from './immigration/nonimmigrant/E1Visa';
import E2Visa from './immigration/nonimmigrant/E2Visa';
import AboutUs from './pages/AboutUs';
import CaseStudies from './pages/CaseStudies';
import CaseStudyDetail from './pages/CaseStudyDetail';
import NewsResources from './pages/NewsResources';
import NewsDetail from './pages/NewsDetail';
import PrivacyPolicy from './pages/PrivacyPolicy';
import ContactModal from './components/ContactModal';
import Slide1 from './evaluationforms/Slide1';
import FloatingWhatsapp from './components/FloatingWhatsapp';
import Footer from './footer/Footer';
import './index.css';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function AppContent() {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isEvaluationOpen, setIsEvaluationOpen] = useState(false);

  useEffect(() => {
    const handleGlobalClick = (e) => {
      const target = e.target.closest('a, button');
      if (!target) return;

      const href = target.getAttribute('href');
      const bsTarget = target.getAttribute('data-bs-target');
      const text = (target.textContent || target.innerText || '').toUpperCase();

      const isEvaluateBtn =
        target.classList.contains('btn-evaluate-profile') ||
        target.classList.contains('btn-evaluate-pill') ||
        target.classList.contains('evaluate-profile-sidebar-btn') ||
        text.includes('EVALUATE MY PROFILE') ||
        text.includes('EVALUATE YOUR PROFILE') ||
        text.includes('EVALUATE MY CASE') ||
        text.includes('EVALUATE YOUR CASE') ||
        text.includes('EVALUATE PROFILE') ||
        href === '#evaluate';

      if (isEvaluateBtn) {
        e.preventDefault();
        setIsEvaluationOpen(true);
        return;
      }

      const isContactBtn =
        target.classList.contains('btn-contact-pill') ||
        target.classList.contains('schedule-call') ||
        target.classList.contains('btn-sidebar-consultation') ||
        target.classList.contains('btn-profile-consultation') ||
        target.classList.contains('btn-about-cta') ||
        href === '#contact' ||
        href === '#modal-2798' ||
        bsTarget === '#modal-2798';

      if (isContactBtn) {
        e.preventDefault();
        setIsContactOpen(true);
      }
    };

    document.addEventListener('click', handleGlobalClick);
    return () => document.removeEventListener('click', handleGlobalClick);
  }, []);

  return (
    <div className="app">
      <ScrollToTop />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/evaluate" element={<Slide1 isPage={true} />} />
          <Route path="/evaluation" element={<Slide1 isPage={true} />} />
          <Route path="/our-people" element={<OurPeople />} />
          <Route path="/our-people/:id" element={<AttorneyProfile />} />
          <Route path="/immigration/business-immigration-lawyers" element={<BusinessLawers />} />
          <Route path="/immigration/investor-visa-lawyers" element={<InvestorLawyers />} />
          <Route path="/immigration/founders-startups" element={<FoundersStartups />} />
          <Route path="/immigration/corporate-concierge" element={<CorporateConcierge />} />
          <Route path="/immigration/federal-immigration-litigation" element={<FederalLitigation />} />
          <Route path="/immigration/eb-1a-visa" element={<Eb1aVisa />} />
          <Route path="/immigration/eb-1b-visa" element={<Eb1bVisa />} />
          <Route path="/immigration/eb1b-visa" element={<Eb1bVisa />} />
          <Route path="/immigration/eb-2-niw-visa" element={<Eb2NiwVisa />} />
          <Route path="/immigration/eb2-niw-visa" element={<Eb2NiwVisa />} />
          <Route path="/immigration/eb2niw-visa" element={<Eb2NiwVisa />} />
          <Route path="/immigration/eb-5-visa" element={<Eb5Visa />} />
          <Route path="/immigration/eb5-visa" element={<Eb5Visa />} />
          <Route path="/immigration/o-1a-visa" element={<O1aVisa />} />
          <Route path="/immigration/o1a-visa" element={<O1aVisa />} />
          <Route path="/immigration/l-1a-l-1b-visa" element={<L1Visa />} />
          <Route path="/immigration/l-1a-visa" element={<L1Visa />} />
          <Route path="/immigration/l-1b-visa" element={<L1Visa />} />
          <Route path="/immigration/l1a-visa" element={<L1Visa />} />
          <Route path="/immigration/l1b-visa" element={<L1Visa />} />
          <Route path="/immigration/l1-visa" element={<L1Visa />} />
          <Route path="/immigration/e-1-visa" element={<E1Visa />} />
          <Route path="/immigration/e1-visa" element={<E1Visa />} />
          <Route path="/immigration/e-2-visa" element={<E2Visa />} />
          <Route path="/immigration/e2-visa" element={<E2Visa />} />
          <Route path="/immigration/:serviceSlug" element={<ImmigrationServicePage />} />
          <Route path="/about-us" element={<AboutUs />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/case-studies" element={<CaseStudies />} />
          <Route path="/cases" element={<CaseStudies />} />
          <Route path="/news" element={<NewsResources />} />
          <Route path="/resources" element={<NewsResources />} />
          <Route path="/news-and-resources" element={<NewsResources />} />
          <Route path="/case-studies/:caseId" element={<CaseStudyDetail />} />
          <Route path="/news/:articleId" element={<NewsDetail />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/privacy" element={<PrivacyPolicy />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
      <FloatingWhatsapp />
      <ContactModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
      <Slide1 isOpen={isEvaluationOpen} onClose={() => setIsEvaluationOpen(false)} />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}