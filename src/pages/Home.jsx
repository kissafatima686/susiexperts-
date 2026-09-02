import React from 'react';
import Hero from '../components/Hero';
import StatsBar from '../components/StatsBar';
import RecognitionSection from '../components/RecognitionSection';
import StrategicSection from '../components/StrategicSection';
import ExperienceMattersSection from '../components/ExperienceMattersSection';
import WhyChooseSection from '../components/WhyChooseSection';
import SuccessSection from '../components/SuccessSection';
import InsightsSection from '../components/InsightsSection';
import TestimonialsSection from '../components/TestimonialsSection';
import BottomCtaBanner from '../components/BottomCtaBanner';
import './Home.css';

export default function Home() {
  return (
    <div className="home-page">
      <Hero />
      <StatsBar />
      <RecognitionSection />
      <StrategicSection />
      <ExperienceMattersSection />
      <WhyChooseSection />
      <SuccessSection />
      <InsightsSection />
      <TestimonialsSection />
      <BottomCtaBanner />
    </div>
  );
}