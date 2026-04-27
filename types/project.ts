export type ProjectType = 'fix-flip' | 'multifamily' | 'single-family';

export interface Project {
  id: string;
  title: string;
  type: ProjectType;
  location: string;
  year: number;
  roi: number;
  image: string;
  description: string;
}
