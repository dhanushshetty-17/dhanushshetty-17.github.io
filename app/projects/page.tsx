import SectionHead from "../../components/ui/SectionHead";
import ProjectCard from "../../components/ui/ProjectCard";
import { allProjects } from "../../data/projects-all";
import { projectMedia } from "../../data/project-media";
import RepositoryDirectory from "../../components/RepositoryDirectory";
import { repositories } from "../../data/repositories";
import { pageMetadata } from "../../lib/site";

export const metadata = pageMetadata("Projects", "Explore Dhanush Shetty’s engineering case studies and public GitHub projects.", "/projects");

export default function Projects() {
  const projectsWithMedia = allProjects.filter(({ slug }) => projectMedia[slug]);
  return (
    <div className="wrap page">
      <SectionHead label="Project index" title="Work" note="Engineering case studies and public source code, from booking and payments to applied AI." />
      {projectsWithMedia.length > 0 && (
        <section className="project-previews" aria-labelledby="project-previews-title">
          <h2 className="eyebrow" id="project-previews-title">Project previews</h2>
          <div className="work-grid">
            {projectsWithMedia.map((project) => <ProjectCard key={project.slug} p={project} />)}
          </div>
        </section>
      )}
      <RepositoryDirectory entries={repositories} />
    </div>
  );
}
