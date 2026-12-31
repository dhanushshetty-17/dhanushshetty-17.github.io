import Link from "next/link";
import SectionHead from "../../components/ui/SectionHead";
import { profile } from "../../data/profile";
import { pageMetadata } from "../../lib/site";

export const metadata = pageMetadata("Education", "Information Science and Engineering at Atria Institute of Technology, Bengaluru.", "/education");

export default function Education() {
  const { degree, college, expected, cgpa, coursework } = profile.education;
  return (
    <div className="wrap page">
      <SectionHead label="Academic background" title="Education" note={degree} />
      <div className="editorial-grid">
        <section className="editorial-copy">
          <h2>{college}</h2>
          <p>{profile.location} · {expected}</p>
          <p>CGPA {cgpa}</p>
          <h3>Relevant coursework</h3>
          <ul className="tags">{coursework.map((item) => <li key={item}>{item}</li>)}</ul>
        </section>
        <aside className="side-panel">
          <h2>Further learning</h2>
          <p>Selected coursework and credentials in cloud computing, data engineering, network security, and AI.</p>
          <Link className="text-link" href="/certifications">See credentials <span aria-hidden="true">↗</span></Link>
        </aside>
      </div>
    </div>
  );
}
