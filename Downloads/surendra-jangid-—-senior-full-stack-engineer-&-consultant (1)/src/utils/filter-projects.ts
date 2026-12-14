import type { ProjectCaseStudy } from '../types/portfolio.ts';

export type FilterCategory = 'all' | 'web_apps' | 'engineering' | 'ecommerce';

export function filterProjects(
  projects: ProjectCaseStudy[],
  category: FilterCategory,
  searchQuery: string = ''
): ProjectCaseStudy[] {
  const query = searchQuery.trim().toLowerCase();

  return projects.filter((project) => {
    // Category match
    const categoryMatch = category === 'all' || project.category === category;
    if (!categoryMatch) return false;

    // Search query match
    if (!query) return true;

    const inTitle = project.title.toLowerCase().includes(query);
    const inSubtitle = project.subtitle.toLowerCase().includes(query);
    const inProblem = project.problem.toLowerCase().includes(query);
    const inSolution = project.solution.toLowerCase().includes(query);
    const inStack = project.techStack.some((tech) => tech.toLowerCase().includes(query));

    return inTitle || inSubtitle || inProblem || inSolution || inStack;
  });
}
