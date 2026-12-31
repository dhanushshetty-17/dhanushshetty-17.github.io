import Link from "next/link";
import { profile } from "../../data/profile";
import { asset } from "../../lib/site";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-inner">
        <div><Link className="wordmark" href="/">Dhanush Shetty</Link>
          <p>{profile.location}</p></div>
        <nav aria-label="Footer links">
          <Link href="/education">Education</Link>
          <Link href="/skills">Skills</Link>
          <Link href="/build">Process</Link>
          <a href={profile.github}>GitHub ↗</a>
          <a href={profile.linkedin}>LinkedIn ↗</a>
          <a href={asset(profile.resumePath)}>Résumé ↗</a>
        </nav>
      </div>
    </footer>
  );
}
