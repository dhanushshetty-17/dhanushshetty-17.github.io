import { projects, type Project } from "./projects-a";
import { moreProjects } from "./projects-b";
import { projectNotes } from "./project-notes";

export type { Project };
export const allProjects = [...projects, ...moreProjects].sort((a, b) => a.featuredRank - b.featuredRank);
export const featuredProjects = ["event-ticketing", "micro-saas", "nexus-security"].map((slug) => {
  const project = allProjects.find((entry) => entry.slug === slug);
  if (!project) throw new Error(`Missing featured project: ${slug}`);
  return project;
});

export function getProjectBySlug(slug: string) {
  return allProjects.find((project) => project.slug === slug);
}

export function projectTitle(project: Project) {
  return projectNotes[project.slug].title;
}
