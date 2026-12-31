import Link from "next/link";
import { projectNotes } from "../../data/project-notes";
import type { Project } from "../../data/projects-all";
import ProjectFigure from "./ProjectFigure";

export default function ProjectCard({ p }: { p: Project }) {
  const note = projectNotes[p.slug];

  return (
    <article className="work-card">
      <ProjectFigure project={p} compact />
      <div className="work-card-body">
        <p className="eyebrow">{note.category} <span aria-hidden="true">/</span> {note.type}</p>
        <h3><Link href={`/projects/${p.slug}`}>{note.title}</Link></h3>
        <p>{p.oneLiner}</p>
        <ul className="tags" aria-label="Key technologies">
          {p.stack.slice(0, 3).map((item) => <li key={item}>{item}</li>)}
        </ul>
      </div>
    </article>
  );
}
