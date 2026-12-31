import type { MetadataRoute } from "next";
import { allProjects } from "../data/projects-all";
import { canonicalPath, siteOrigin } from "../lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteOrigin) return [];

  return [
    "/", "/projects", "/certifications", "/about", "/skills", "/education",
    "/github", "/build", "/contact", ...allProjects.map((project) => `/projects/${project.slug}`)
  ].map((path) => ({ url: new URL(canonicalPath(path), siteOrigin).toString() }));
}
