import HeroSection from '@/components/home/HeroSection';
import AboutSection from '@/components/home/AboutSection';
import CoursesSection from '@/components/home/CoursesSection';
import LearningJourneySection from '@/components/home/LearningJourneySection';
import WhyEdufinixSection from '@/components/home/WhyEdufinixSection';
import MarketInsightsSection from '@/components/home/MarketInsightsSection';
import TestimonialsSection from '@/components/home/TestimonialsSection';
import FaqSection from '@/components/home/FaqSection';
import AdmissionsSection from '@/components/home/AdmissionsSection';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <CoursesSection />
      <LearningJourneySection />
      <WhyEdufinixSection />
      <MarketInsightsSection />
      <TestimonialsSection />
      <FaqSection />
      <AdmissionsSection />
    </>
  );
}
