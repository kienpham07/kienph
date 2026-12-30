import { HeroSection } from '../components/HeroSection';
import { AboutSection } from '../components/AboutSection';
import { QuoteSection } from '../components/QuoteSection';
import { VelocityMarquee } from '../components/VelocityMarquee';
import { FeaturedProjects } from '../components/FeaturedProjects';

export function HomePage() {
  return (
    <main>
      <HeroSection />
      <AboutSection />
      <QuoteSection />
      <VelocityMarquee />
      <FeaturedProjects />
    </main>
  );
}
