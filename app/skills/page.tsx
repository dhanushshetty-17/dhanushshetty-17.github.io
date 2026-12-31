import Link from "next/link";
import SectionHead from "../../components/ui/SectionHead";
import { skillGroups } from "../../data/skills";
import { pageMetadata } from "../../lib/site";

export const metadata = pageMetadata("Skills", "Languages, frameworks, and tools used in Dhanush Shetty’s public projects.", "/skills");

export default function Skills() {
  return (
    <div className="wrap page">
      <SectionHead label="Technical toolkit" title="Skills" note="Languages, frameworks, and tools I’ve used in projects you can inspect." />
      <div className="notes-grid">
        {skillGroups.map((group) => (
          <article key={group.title}>
            <h2>{group.title}</h2>
            <ul className="tags">{group.skills.map((skill) => <li key={skill}>{skill}</li>)}</ul>
            <Link className="text-link" href={`/projects/${group.slug}`}>{group.evidence} <span aria-hidden="true">↗</span></Link>
          </article>
        ))}
      </div>
    </div>
  );
}
