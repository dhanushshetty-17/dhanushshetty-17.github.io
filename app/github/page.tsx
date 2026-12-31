import SectionHead from "../../components/ui/SectionHead";
import RepositoryDirectory from "../../components/RepositoryDirectory";
import { lastRepositoryUpdate, repositories } from "../../data/repositories";
import { profile } from "../../data/profile";
import { pageMetadata } from "../../lib/site";

export const metadata = pageMetadata("GitHub", "Browse public source code and recent repository activity from Dhanush Shetty’s GitHub account.", "/github");

export default function GitHub() {
  const languages = new Set(repositories.map((repo) => repo.language).filter(Boolean));
  const date = lastRepositoryUpdate ? new Intl.DateTimeFormat("en", { dateStyle: "medium", timeZone: "UTC" }).format(new Date(lastRepositoryUpdate)) : undefined;

  return (
    <div className="wrap page">
      <SectionHead label={`@${profile.githubLogin}`} title="GitHub" note="Public repositories, with project summaries and the most recent recorded push dates." />
      <dl className="stats-strip">
        <div><dt>Public repositories</dt><dd>{repositories.length}</dd></div>
        <div><dt>Primary languages</dt><dd>{languages.size}</dd></div>
        {date && <div><dt>Latest recorded push</dt><dd>{date}</dd></div>}
      </dl>
      <p className="catalog-note">Updated on site builds. <a className="text-link" href={profile.github}>Open GitHub profile <span aria-hidden="true">↗</span></a></p>
      <RepositoryDirectory entries={repositories} initialSort="recent" />
    </div>
  );
}
