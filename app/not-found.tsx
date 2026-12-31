import Link from "next/link";

export default function NotFound() {
  return (
    <section className="wrap page">
      <header className="page-heading">
        <p className="eyebrow">404</p>
        <h1>Page not found</h1>
      </header>
      <Link className="button button-primary" href="/projects">Browse projects <span aria-hidden="true">↗</span></Link>
    </section>
  );
}
