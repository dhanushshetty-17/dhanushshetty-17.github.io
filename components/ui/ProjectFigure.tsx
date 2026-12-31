import Image from "next/image";
import { projectNotes } from "../../data/project-notes";
import { projectMedia } from "../../data/project-media";
import { asset } from "../../lib/site";
import type { Project } from "../../data/projects-all";

export default function ProjectFigure({ project, compact = false }: { project: Project; compact?: boolean }) {
  const note = projectNotes[project.slug];
  const media = projectMedia[project.slug];
  const main = media?.screenshots[0];
  if (media && main) {
    return (
      <figure className="project-media">
        <Image src={asset(main.src)} alt={main.alt} width={1280} height={800}
          sizes={compact ? "(min-width: 800px) 48vw, 100vw" : "(min-width: 1200px) 1100px, 100vw"} />
        <figcaption>{main.alt}</figcaption>
        {(media.walkthrough || (!compact && media.screenshots.length > 1)) && (
          <details>
            <summary>{media.walkthrough ? "Watch the walkthrough" : "More screenshots"}</summary>
            {media.walkthrough && (
              <Image src={asset(media.walkthrough)} alt={`Demo of ${note.title}`}
                width={960} height={600} unoptimized />
            )}
            {!compact && media.screenshots.slice(1).map((shot) => (
              <figure key={shot.src}>
                <Image src={asset(shot.src)} alt={shot.alt} width={1280} height={800} />
                <figcaption>{shot.alt}</figcaption>
              </figure>
            ))}
          </details>
        )}
      </figure>
    );
  }

  return (
    <figure className={`project-figure figure-${note.accent}${compact ? " figure-compact" : ""}`}>
      <figcaption><span>System flow</span><span>{note.type}</span></figcaption>
      <ol className="flow">
        {note.steps.map((step) => <li key={step}><span className="flow-dot" aria-hidden="true" />{step}</li>)}
      </ol>
    </figure>
  );
}
