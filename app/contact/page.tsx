import SectionHead from "../../components/ui/SectionHead";
import CopyEmail from "../../components/ui/CopyEmail";
import { profile } from "../../data/profile";
import { asset, pageMetadata } from "../../lib/site";

export const metadata = pageMetadata("Contact", "Contact Dhanush Shetty for software engineering, backend, and QA opportunities.", "/contact");

export default function Contact() {
  return (
    <div className="wrap page">
      <SectionHead label={profile.location} title="Get in touch" note="Open to software engineering, backend, and QA internships." />
      <div className="editorial-grid">
        <section className="editorial-copy">
          <h2>Email</h2>
          <a className="email-link" href={`mailto:${profile.email}`}>{profile.email}</a>
          <div className="actions"><CopyEmail email={profile.email} /></div>
        </section>
        <aside className="side-panel">
          <h2>Elsewhere</h2>
          <ul className="link-list">
            <li><a href={profile.github}>GitHub ↗</a></li>
            <li><a href={profile.linkedin}>LinkedIn ↗</a></li>
            <li><a href={profile.leetcode}>LeetCode ↗</a></li>
            <li><a href={asset(profile.resumePath)}>Résumé ↗</a></li>
          </ul>
        </aside>
      </div>
    </div>
  );
}
