import Link from "next/link";
import { notFound } from "next/navigation";
import { allProjects, getProjectBySlug } from "../../../data/projects-all";
import { projectNotes } from "../../../data/project-notes";
import { pageMetadata } from "../../../lib/site";
import ProjectFigure from "../../../components/ui/ProjectFigure";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return allProjects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();
  return pageMetadata(projectNotes[slug].title, project.oneLiner, `/projects/${slug}`);
}

export default async function ProjectDetail({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();
  const note = projectNotes[slug];
  const index = allProjects.indexOf(project);
  const next = allProjects[index + 1] ?? allProjects[0];

  return (
    <article className="wrap page case-study">
      <Link className="back-link" href="/projects">← All projects</Link>
      <header className="page-heading case-heading">
        <p className="eyebrow">{note.category} <span aria-hidden="true">/</span> {note.type}</p>
        <h1>{note.title}</h1>
        <p className="lead">{project.oneLiner}</p>
        {(project.repo || project.demo) && (
          <div className="actions">
            {project.repo && <a className="button button-primary" href={project.repo}>View source <span aria-hidden="true">↗</span></a>}
            {project.demo && <a className="button button-quiet" href={project.demo}>Open demo <span aria-hidden="true">↗</span></a>}
          </div>
        )}
      </header>
      <ProjectFigure project={project} />
      <div className="case-layout">
        <aside className="case-sidebar">
          <h2 className="eyebrow">On this page</h2>
          <nav aria-label="Case study sections">
            <a href="#problem">Problem</a>
            <a href="#architecture">Architecture</a>
            <a href="#features">Key features</a>
            <a href="#limitations">Limitations</a>
          </nav>
          <h2 className="eyebrow">Stack</h2>
          <ul className="tags">{project.stack.map((item) => <li key={item}>{item}</li>)}</ul>
        </aside>
        <div className="case-content">
          <section id="problem">
            <h2>Problem</h2>
            <p>{project.problem}</p>
            <p>{project.solution}</p>
          </section>
          <section id="architecture">
            <h2>Architecture</h2>
            <p>{project.architecture}</p>
            <details>
              <summary>Design decision</summary>
              <p>{note.decision}</p>
              {project.evidence && <a className="text-link" href={project.evidence.url}>{project.evidence.label} <span aria-hidden="true">↗</span></a>}
            </details>
          </section>
          <section id="features">
            <h2>Key features</h2>
            <ul className="bullets">{project.features.map((item) => <li key={item}>{item}</li>)}</ul>
          </section>
          <section id="limitations">
            <h2>Limitations</h2>
            <p>{project.limitations}</p>
          </section>
        </div>
      </div>
      <div className="next-case">
        <p className="eyebrow">Next case study</p>
        <Link href={`/projects/${next.slug}`}>{projectNotes[next.slug].title} <span aria-hidden="true">↗</span></Link>
      </div>
    </article>
  );
}
