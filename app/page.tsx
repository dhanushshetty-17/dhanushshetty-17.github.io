import Image from "next/image";
import Link from "next/link";
import { profile } from "../data/profile";
import { featuredProjects } from "../data/projects-all";
import FeaturedProject from "../components/ui/FeaturedProject";
import ProjectCard from "../components/ui/ProjectCard";
import { asset, pageMetadata } from "../lib/site";

export const metadata = {
  ...pageMetadata(profile.name, profile.summary, "/"),
  title: { absolute: "Dhanush Shetty · Software Engineering" }
};

export default function Home() {
  const [lead, ...selected] = featuredProjects;

  return (
    <>
      <section className="wrap hero" aria-labelledby="intro">
        <div className="hero-copy">
          <p className="eyebrow hero-eyebrow"><span className="signal" aria-hidden="true" /> Software engineering portfolio</p>
          <h1 id="intro">Dhanush <em>Shetty.</em></h1>
          <p className="hero-summary">{profile.summary}</p>
          <div className="actions">
            <Link className="button button-primary" href="/projects">Explore my work <span aria-hidden="true">↗</span></Link>
            <a className="button button-quiet" href={asset(profile.resumePath)}>View résumé <span aria-hidden="true">↗</span></a>
          </div>
          <dl className="hero-meta">
            <div><dt>Based in</dt><dd>{profile.location}</dd></div>
            <div><dt>Focus</dt><dd>Full-stack systems &amp; applied AI</dd></div>
          </dl>
        </div>
        <div className="hero-media">
          <Image src={asset("/images/circuit-board.webp")} fill sizes="(max-width: 47.99rem) 100vw, (max-width: 75rem) 42vw, 500px"
            alt="" preload className="hero-image" />
        </div>
      </section>

      <section className="wrap home-work" id="selected-work" aria-labelledby="work-title">
        <header className="section-title">
          <h2 id="work-title">Selected work<span aria-hidden="true">.</span></h2>
          <Link className="text-link" href="/projects">All projects <span aria-hidden="true">↗</span></Link>
        </header>
        <FeaturedProject p={lead} />
        <div className="work-grid">
          {selected.map((project) => <ProjectCard key={project.slug} p={project} />)}
        </div>
      </section>

      <section className="wrap home-links" aria-label="Background and learning">
        <article>
          <p className="eyebrow">Background</p>
          <h2>Engineering student in Bengaluru.</h2>
          <p>I’m studying Information Science and Engineering at Atria Institute of Technology and building projects in payments, reservation workflows, and applied AI.</p>
          <Link className="text-link" href="/about">About me <span aria-hidden="true">↗</span></Link>
        </article>
        <article>
          <p className="eyebrow">Learning</p>
          <h2>Selected credentials.</h2>
          <p>Cloud computing, AI, network security, data engineering, and a Datacom software development simulation.</p>
          <Link className="text-link" href="/certifications">View credentials <span aria-hidden="true">↗</span></Link>
        </article>
      </section>
      <section className="contact-band">
        <div className="wrap">
          <div>
            <h2>Let’s talk engineering.</h2>
            <p>I’m open to software engineering, backend, and QA internship opportunities.</p>
          </div>
          <Link className="button button-light" href="/contact">Get in touch <span aria-hidden="true">↗</span></Link>
        </div>
      </section>
    </>
  );
}
