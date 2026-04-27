import type { Project, ProjectType } from '@/types/project';

export type FilterValue = ProjectType | 'all';

export function filterProjects(projects: Project[], filter: FilterValue): Project[] {
  if (filter === 'all') return projects;
  return projects.filter(p => p.type === filter);
}
