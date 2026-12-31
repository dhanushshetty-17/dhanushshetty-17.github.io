import Link from "next/link";
import SectionHead from "../../components/ui/SectionHead";
import { profile } from "../../data/profile";
import { pageMetadata } from "../../lib/site";

export const metadata = pageMetadata("About", "Education, project interests, and engineering approach of Dhanush Shetty.", "/about");

export default function About() {
  return (
    <div className="wrap page">
      <SectionHead label={profile.location} title="About me" note="I’m Dhanush, a software engineering student who learns by building complete systems." />
      <div className="editorial-grid">
        <div className="editorial-copy">
          <h2>What I build</h2>
          <p>I’m interested in the decisions behind a working product: who owns a state change, how the API handles invalid input, and what evidence shows that a feature works. Those questions show up in my ticketing system, invoice tracker, and applied AI projects.</p>
          <h2>What I’m looking for</h2>
          <p>I’m open to software engineering, backend, and QA internships where I can build features, work on API design, and test the paths users depend on.</p>
          <Link className="text-link" href="/build">How I build <span aria-hidden="true">↗</span></Link>
        </div>
        <aside className="side-panel">
          <p className="eyebrow">Education</p>
          <h2>{profile.education.college}</h2>
          <p>{profile.education.degree}</p>
          <p>{profile.education.expected}</p>
          <Link className="text-link" href="/education">Education details <span aria-hidden="true">↗</span></Link>
        </aside>
      </div>
      <section className="page-section" aria-labelledby="milestones-title">
        <div className="section-title"><h2 id="milestones-title">Milestones<span aria-hidden="true">.</span></h2></div>
        <div className="notes-grid">
          <article><p className="eyebrow">October 2026 · Forage</p><h3>Datacom job simulation</h3>
            <p>Practiced software review, root-cause analysis, and bug fixing.</p>
            <Link className="text-link" href="/certifications">View credential <span aria-hidden="true">↗</span></Link>
          </article>
          <article><p className="eyebrow">Project challenge</p><h3>India Runs Data &amp; AI</h3>
            <p>Built RoleFit Intelligence, a challenge entry that explains how candidate rankings are produced.</p>
            <Link className="text-link" href="/projects/rolefit-intelligence">Read case study <span aria-hidden="true">↗</span></Link>
          </article>
        </div>
      </section>
    </div>
  );
}
