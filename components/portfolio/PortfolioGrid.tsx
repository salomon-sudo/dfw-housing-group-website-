'use client';
import { useState } from 'react';
import type { Project } from '@/types/project';
import { filterProjects, type FilterValue } from '@/lib/portfolio';
import PortfolioCard from './PortfolioCard';

const filters: { value: FilterValue; label: string }[] = [
  { value: 'all',           label: 'All'           },
  { value: 'fix-flip',      label: 'Fix & Flip'    },
  { value: 'multifamily',   label: 'Multifamily'   },
  { value: 'single-family', label: 'Single-Family' },
];

interface PortfolioGridProps {
  projects: Project[];
}

export default function PortfolioGrid({ projects }: PortfolioGridProps) {
  const [active, setActive] = useState<FilterValue>('all');
  const visible = filterProjects(projects, active);

  return (
    <div>
      {/* Filter chips */}
      <div className="flex flex-wrap gap-3 mb-10">
        {filters.map(f => (
          <button
            key={f.value}
            onClick={() => setActive(f.value)}
            className={`px-4 py-1.5 rounded-full text-sm font-semibold border transition-colors duration-150 ${
              active === f.value
                ? 'bg-teal-500 border-teal-500 text-white'
                : 'bg-teal-50 border-teal-200 text-teal-700 hover:bg-teal-100'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {visible.map(p => (
          <PortfolioCard key={p.id} project={p} />
        ))}
      </div>

      {visible.length === 0 && (
        <p className="text-gray-400 text-center py-16">No projects found for this filter.</p>
      )}
    </div>
  );
}
