import { filterProjects } from '@/lib/portfolio';
import type { Project } from '@/types/project';

const projects: Project[] = [
  { id: '1', title: 'A', type: 'fix-flip',      location: 'Dallas, TX',     year: 2024, roi: 30, image: '', description: '' },
  { id: '2', title: 'B', type: 'multifamily',   location: 'Fort Worth, TX', year: 2024, roi: 25, image: '', description: '' },
  { id: '3', title: 'C', type: 'single-family', location: 'Denton, TX',     year: 2023, roi: 40, image: '', description: '' },
  { id: '4', title: 'D', type: 'fix-flip',      location: 'Dallas, TX',     year: 2023, roi: 50, image: '', description: '' },
];

describe('filterProjects', () => {
  it('returns all projects when filter is "all"', () => {
    expect(filterProjects(projects, 'all')).toHaveLength(4);
  });

  it('returns only fix-flip projects', () => {
    const result = filterProjects(projects, 'fix-flip');
    expect(result).toHaveLength(2);
    expect(result.every(p => p.type === 'fix-flip')).toBe(true);
  });

  it('returns only multifamily projects', () => {
    const result = filterProjects(projects, 'multifamily');
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe('2');
  });

  it('returns only single-family projects', () => {
    const result = filterProjects(projects, 'single-family');
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe('3');
  });

  it('returns empty array if no projects match filter', () => {
    expect(filterProjects([], 'fix-flip')).toEqual([]);
  });
});
