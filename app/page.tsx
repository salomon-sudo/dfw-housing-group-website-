import HeroSection from '@/components/home/HeroSection';
import MetricsBar from '@/components/home/MetricsBar';
import HowItWorksTeaser from '@/components/home/HowItWorksTeaser';
import PortfolioTeaser from '@/components/home/PortfolioTeaser';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <MetricsBar />
      <HowItWorksTeaser />
      <PortfolioTeaser />
    </>
  );
}
