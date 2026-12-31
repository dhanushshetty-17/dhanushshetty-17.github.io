import snapshot from "./github-snapshot.json";
import { allProjects } from "./projects-all";
import { projectNotes } from "./project-notes";
import { profile } from "./profile";

export type Repository = (typeof snapshot.repos)[number];

export type RepositoryRow = Repository & {
  title: string;
  summary: string | null;
  category: string;
  slug?: string;
  rank: number;
  stack: string[];
};

export const repositories: RepositoryRow[] = snapshot.repos.map((repo) => {
  const project = allProjects.find((entry) => entry.repo?.toLowerCase() === repo.url.toLowerCase());
  const note = project ? projectNotes[project.slug] : undefined;

  let category = "Repository";
  let summary = repo.description;
  if (repo.name === profile.githubLogin) {
    category = "Profile";
    summary = "Profile README for my GitHub account.";
  }
  if (repo.name.toLowerCase() === "tnsif") {
    category = "Practice";
    summary = "Java programming practice and exercises.";
  }

  return {
    ...repo,
    title: note?.title ?? repo.name,
    summary: project?.oneLiner ?? summary,
    category: note?.category ?? category,
    slug: project?.slug,
    rank: project?.featuredRank ?? Number.MAX_SAFE_INTEGER,
    stack: project?.stack ?? []
  };
});

export const lastRepositoryUpdate = repositories.map((repo) => repo.pushedAt).sort().at(-1);
