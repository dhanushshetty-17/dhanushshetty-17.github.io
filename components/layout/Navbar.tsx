"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const nav = [
  { href: "/projects", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/certifications", label: "Credentials" },
  { href: "/github", label: "GitHub" },
  { href: "/contact", label: "Contact" }
];

export type SearchPage = { href: string; label: string; group: string };

export default function Navbar({ pages, resume }: { pages: SearchPage[]; resume: string }) {
  const pathname = usePathname();
  const router = useRouter();
  const dialog = useRef<HTMLDialogElement>(null);
  const searchInput = useRef<HTMLInputElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery] = useState("");
  const matches = pages.filter((page) => `${page.label} ${page.group}`.toLowerCase().includes(query.trim().toLowerCase()));

  function openSearch() {
    if (dialog.current?.open) return;
    dialog.current?.showModal();
    searchInput.current?.focus();
  }

  useEffect(() => {
    function handleShortcut(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        openSearch();
      }
    }
    window.addEventListener("keydown", handleShortcut);
    return () => window.removeEventListener("keydown", handleShortcut);
  }, []);

  return (
    <header className="site-header">
      <div className="wrap site-header-inner">
        <Link className="wordmark" href="/" onClick={() => setMenuOpen(false)}>
          <span className="monogram" aria-hidden="true">DS</span>
          <span>Dhanush Shetty</span>
        </Link>
        <button ref={menuButton} className="menu-toggle" type="button" aria-expanded={menuOpen}
          aria-controls="site-navigation" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? "Close" : "Menu"}
        </button>
        <nav id="site-navigation" className={menuOpen ? "site-nav is-open" : "site-nav"} aria-label="Main navigation"
          onKeyDown={(event) => {
            if (event.key === "Escape" && menuOpen) {
              setMenuOpen(false);
              menuButton.current?.focus();
            }
          }}>
          {nav.map((item) => {
            const current = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link key={item.href} href={item.href} aria-current={current ? "page" : undefined}
                onClick={() => setMenuOpen(false)}>{item.label}</Link>
            );
          })}
        </nav>
        <div className="header-tools">
          <button className="search-trigger" onClick={openSearch} aria-label="Search site"
            aria-keyshortcuts="Control+K Meta+K" type="button">
            <span className="search-icon" aria-hidden="true" /><kbd>Ctrl K</kbd>
          </button>
          <a className="header-resume" href={resume} target="_blank" rel="noreferrer">Résumé <span aria-hidden="true">↗</span></a>
        </div>
      </div>
      <dialog ref={dialog} className="search-dialog" aria-labelledby="search-title" onClose={() => setQuery("")}>
        <div className="dialog-head">
          <h2 id="search-title">Search portfolio</h2>
          <form method="dialog"><button type="submit" className="text-button" aria-label="Close search">Esc</button></form>
        </div>
        <form onSubmit={(event) => {
          event.preventDefault();
          if (!matches[0]) return;
          dialog.current?.close();
          setMenuOpen(false);
          router.push(matches[0].href);
        }}>
          <label className="sr-only" htmlFor="site-query">Search pages and projects</label>
          <input ref={searchInput} className="field" id="site-query" type="search" value={query}
            onChange={(event) => setQuery(event.target.value)} placeholder="Find a project or page" />
        </form>
        <ul className="dialog-results">
          {matches.map(({ href, label, group }) => (
            <li key={href}><Link href={href} onClick={() => { dialog.current?.close(); setMenuOpen(false); }}>
              <span>{label}</span><span className="eyebrow">{group}</span>
            </Link></li>
          ))}
        </ul>
        {matches.length === 0 && <p className="empty-state" role="status">No matching pages.</p>}
      </dialog>
    </header>
  );
}
