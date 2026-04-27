import Image from 'next/image';
import type { Project } from '@/types/project';

const typeLabels: Record<string, string> = {
  'fix-flip': 'Fix & Flip',
  'multifamily': 'Multifamily',
  'single-family': 'Single-Family',
};

interface PortfolioCardProps {
  project: Project;
}

export default function PortfolioCard({ project }: PortfolioCardProps) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-200">
      <div className="relative h-48 bg-gradient-to-br from-teal-500 to-teal-700">
        {project.image && project.image !== '/portfolio/placeholder.jpg' && (
          <Image
            src={project.image}
            alt={project.title}
            fill
            className="object-cover"
          />
        )}
      </div>
      <div className="p-5">
        <div className="flex items-center justify-between mb-2">
          <span className="bg-gray-900 text-teal-400 text-xs font-semibold px-2.5 py-1 rounded">
            {typeLabels[project.type] ?? project.type}
          </span>
          <span className="text-teal-500 text-sm font-bold">+{project.roi}% ROI</span>
        </div>
        <h3 className="text-gray-900 font-bold text-base mb-1">{project.title}</h3>
        <p className="text-gray-400 text-xs">{project.location} · {project.year}</p>
      </div>
    </div>
  );
}
