import PageHero from '@/components/ui/PageHero';
import SectionHeader from '@/components/ui/SectionHeader';
import PortfolioGrid from '@/components/portfolio/PortfolioGrid';
import projectsData from '@/data/projects.json';
import type { Project } from '@/types/project';

export const metadata = {
  title: 'Portfolio | DFW Housing Group',
  description: 'Browse completed residential real estate projects across Dallas–Fort Worth.',
};

export default function PortfolioPage() {
  const projects = projectsData as Project[];
  return (
    <>
      <PageHero
        title="Our Portfolio"
        subtitle="50+ completed projects across the Dallas–Fort Worth metro."
      />
      <section className="py-24 px-6 lg:px-12 bg-white">
        <div className="max-w-6xl mx-auto">
          <SectionHeader
            label="Past Projects"
            title="A Track Record You Can See"
            subtitle="Each project reflects our commitment to quality, execution, and investor returns."
          />
          <div className="mt-12">
            <PortfolioGrid projects={projects} />
          </div>
        </div>
      </section>
    </>
  );
}
