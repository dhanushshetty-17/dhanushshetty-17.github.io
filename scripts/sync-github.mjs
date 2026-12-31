import { readFile, rename, unlink, writeFile } from "node:fs/promises";
import { randomUUID } from "node:crypto";

const owner = "dhanushshetty-17";
const snapshot = new URL("../data/github-snapshot.json", import.meta.url);
const tempFile = new URL(`../data/.github-${randomUUID()}.json`, import.meta.url);
const headers = {
  Accept: "application/vnd.github+json",
  "User-Agent": "dhanush-shetty-portfolio"
};

if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

async function getPage(page) {
  const url = `https://api.github.com/users/${owner}/repos?type=owner&per_page=100&page=${page}`;
  const result = await fetch(url, { headers, signal: AbortSignal.timeout(6000) });
  if (!result.ok) throw new Error(`GitHub returned HTTP ${result.status}`);
  const data = await result.json();
  if (!Array.isArray(data)) throw new Error("Invalid repository list");
  return {
    data,
    hasNext: /rel="next"/.test(result.headers.get("link") ?? "")
  };
}

async function main() {
  const repos = new Map();
  for (let page = 1; ; page++) {
    const result = await getPage(page);
    for (const repo of result.data) {
      if (typeof repo.name !== "string" || typeof repo.html_url !== "string" || repo.private) continue;
      repos.set(repo.name.toLowerCase(), {
        name: repo.name,
        url: repo.html_url,
        language: repo.language,
        description: repo.description,
        pushedAt: repo.pushed_at ?? "",
        fork: repo.fork,
        archived: repo.archived,
        stars: repo.stargazers_count
      });
    }
    if (!result.hasNext) break;
  }
  if (!repos.size) throw new Error("GitHub returned no public repositories");

  const next = JSON.stringify({ repos: [...repos.values()].sort((a, b) => a.name.localeCompare(b.name)) }, null, 2) + "\n";
  if (await readFile(snapshot, "utf8") === next) {
    console.log(`Repository catalogue is current (${repos.size} repos).`);
    return;
  }
  try {
    await writeFile(tempFile, next);
    await rename(tempFile, snapshot);
  } finally {
    await unlink(tempFile).catch(() => {});
  }
  console.log(`Updated the repository catalogue (${repos.size} repos).`);
}

main().catch(async (error) => {
  try {
    const cached = JSON.parse(await readFile(snapshot, "utf8"));
    if (!Array.isArray(cached.repos) || !cached.repos.length) throw new Error("No cached repos");
    console.warn(`GitHub sync unavailable (${error.message}). Using the saved catalogue.`);
  } catch {
    console.error(`GitHub sync failed and no usable catalogue is available: ${error.message}`);
    process.exitCode = 1;
  }
});
