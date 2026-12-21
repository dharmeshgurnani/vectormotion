import { HeroSection } from './sections/home-hero-section';
import { FeaturesSection } from './sections/home-features-section';
import { IndustryShowcase } from './sections/home-industry-showcase';
import { CTASection } from './sections/home-cta-section';
import { HomeSponsors } from './sections/home-sponsors-section';

export const metadata = {
  title: 'VectorMotion — AI-ready React Dashboard Blocks',
  description:
    'Stop burning AI tokens on dashboard UI. Point your AI coding agent to animated React dashboard blocks for Finance, AI/ML, Healthcare, Education, and E-Commerce.',
};

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen overflow-hidden">
      <HeroSection />
      <FeaturesSection />
      <IndustryShowcase />
      <CTASection />
      <HomeSponsors/>
    </div>
  );
};
