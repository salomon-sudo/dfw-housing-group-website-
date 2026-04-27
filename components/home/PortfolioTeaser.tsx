import projectsData from '@/data/projects.json';
import type { Project } from '@/types/project';
import PortfolioCard from '@/components/portfolio/PortfolioCard';
import SectionHeader from '@/components/ui/SectionHeader';
import Button from '@/components/ui/Button';

const featured = (projectsData as Project[]).slice(0, 3);

export default function PortfolioTeaser() {
  return (
    <section className="bg-white py-24 px-6 lg:px-12">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          label="Our Work"
          title="Recent Projects"
          subtitle="A track record built on execution, transparency, and results."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
          {featured.map(p => (
            <PortfolioCard key={p.id} project={p} />
          ))}
        </div>

        <div className="text-center mt-12">
          <Button href="/portfolio" variant="outline">
            View Full Portfolio →
          </Button>
        </div>
      </div>
    </section>
  );
}
