"use client";

import Link from "next/link";
import { useId, useState } from "react";
import type { RepositoryRow } from "../data/repositories";

const dateFormat = new Intl.DateTimeFormat("en", { month: "short", year: "numeric", timeZone: "UTC" });

export default function RepositoryDirectory({ entries, initialSort = "featured" }: {
  entries: RepositoryRow[];
  initialSort?: "featured" | "recent";
}) {
  const controls = useId();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [language, setLanguage] = useState("all");
  const [sort, setSort] = useState(initialSort);
  const categories = [...new Set(entries.map((repo) => repo.category))].sort();
  const languages = [...new Set(entries.flatMap((repo) => repo.language ? [repo.language] : []))].sort();
  const normalizedQuery = query.trim().toLowerCase();
  const shown = entries.filter((repo) =>
    (category === "all" || repo.category === category) &&
    (language === "all" || repo.language === language) &&
    [repo.name, repo.title, repo.summary, repo.language, repo.category, ...repo.stack]
      .some((part) => part?.toLowerCase().includes(normalizedQuery))
  ).sort((a, b) => sort === "recent"
    ? b.pushedAt.localeCompare(a.pushedAt) || a.title.localeCompare(b.title)
    : a.rank - b.rank || a.title.localeCompare(b.title));

  function resetFilters() {
    setQuery("");
    setCategory("all");
    setLanguage("all");
    setSort(initialSort);
  }

  return (
    <div className="directory">
      <div className="directory-controls">
        <div className="filter-search">
          <label htmlFor={`${controls}-q`}>Search</label>
          <input className="field" id={`${controls}-q`} type="search" placeholder="Project, language, or technology"
            value={query} onChange={(event) => setQuery(event.target.value)} />
        </div>
        <div>
          <label htmlFor={`${controls}-category`}>Area</label>
          <select className="field" id={`${controls}-category`} value={category} onChange={(event) => setCategory(event.target.value)}>
            <option value="all">All areas</option>
            {categories.map((item) => <option key={item}>{item}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor={`${controls}-language`}>Language</label>
          <select className="field" id={`${controls}-language`} value={language} onChange={(event) => setLanguage(event.target.value)}>
            <option value="all">All languages</option>
            {languages.map((item) => <option key={item}>{item}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor={`${controls}-sort`}>Sort by</label>
          <select className="field" id={`${controls}-sort`} value={sort}
            onChange={(event) => setSort(event.target.value === "recent" ? "recent" : "featured")}>
            <option value="featured">Featured</option>
            <option value="recent">Recently pushed</option>
          </select>
        </div>
      </div>
      <div className="directory-count">
        <p aria-live="polite">{shown.length} of {entries.length} repositories</p>
        {(query || category !== "all" || language !== "all" || sort !== initialSort) &&
          <button className="text-button" type="button" onClick={resetFilters}>Reset filters</button>}
      </div>
      {shown.length === 0 && <p className="empty-state">No projects match these filters.</p>}
      <ul className="repo-list">
        {shown.map((repo) => (
          <li key={repo.url}>
            <article className="repo-row">
              <div>
                <p className="eyebrow">{[repo.category, repo.language, repo.fork ? "Fork" : null, repo.archived ? "Archived" : null].filter(Boolean).join(" / ")}</p>
                <h2>{repo.slug ? <Link href={`/projects/${repo.slug}`}>{repo.title}</Link> : <a href={repo.url}>{repo.title}</a>}</h2>
                {repo.summary && <p>{repo.summary}</p>}
              </div>
              <div className="repo-actions">
                {repo.pushedAt && <time className="eyebrow" dateTime={repo.pushedAt}>{dateFormat.format(new Date(repo.pushedAt))}</time>}
                <a className="text-link" href={repo.url} aria-label={`Source code for ${repo.title}`}>GitHub <span aria-hidden="true">↗</span></a>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </div>
  );
}
