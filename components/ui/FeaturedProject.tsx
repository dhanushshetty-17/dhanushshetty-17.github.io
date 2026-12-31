import Link from "next/link";
import { projectNotes } from "../../data/project-notes";
import type { Project } from "../../data/projects-all";
import ProjectFigure from "./ProjectFigure";

export default function FeaturedProject({ p }: { p: Project }) {
  const note = projectNotes[p.slug];

  return (
    <article className="featured-project">
      <div className="featured-copy">
        <p className="eyebrow">{note.category} <span aria-hidden="true">/</span> {note.type}</p>
        <h3>{note.title}</h3>
        <p>{p.oneLiner}</p>
        <ul className="tags" aria-label="Key technologies">
          {p.stack.slice(0, 4).map((item) => <li key={item}>{item}</li>)}
        </ul>
        <Link className="text-link" href={`/projects/${p.slug}`}>Read case study <span aria-hidden="true">↗</span></Link>
      </div>
      <ProjectFigure project={p} />
    </article>
  );
}
