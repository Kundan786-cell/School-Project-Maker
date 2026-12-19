import { BenefitsSection } from '../components/home/BenefitsSection';
import { HeroSection } from '../components/home/HeroSection';
import { HowItWorksSection } from '../components/home/HowItWorksSection';
import { ProjectExplorerSection } from '../components/home/ProjectExplorerSection';

export function HomePage() {
  return (
    <div>
      <HeroSection />
      <ProjectExplorerSection />
      <HowItWorksSection />
      <BenefitsSection />
    </div>
  );
}
