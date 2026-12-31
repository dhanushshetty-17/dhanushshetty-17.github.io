import type { Metadata } from "next";
import { profile } from "../data/profile";

export const basePath = process.env.NEXT_PUBLIC_BASE_PATH?.replace(/\/$/, "") ?? "";
export const siteOrigin = process.env.SITE_URL ? new URL(process.env.SITE_URL).origin : undefined;

export function asset(path: string) {
  return `${basePath}${path}`;
}

export function canonicalPath(path: string) {
  return path === "/" ? `${basePath}/` : `${basePath}${path.replace(/\/$/, "")}/`;
}

export function pageMetadata(title: string, description: string, path: string): Metadata {
  const url = siteOrigin ? new URL(canonicalPath(path), siteOrigin) : undefined;
  const socialTitle = path === "/" ? profile.name : `${title} · ${profile.name}`;
  const image = siteOrigin ? new URL(asset("/social-card.png"), siteOrigin) : undefined;
  return {
    title,
    description,
    alternates: url ? { canonical: url.href } : undefined,
    openGraph: {
      type: "website",
      title: socialTitle,
      description,
      siteName: profile.name,
      url,
      images: image ? [{ url: image, width: 1200, height: 630, alt: "Dhanush Shetty · Software Engineering" }] : undefined
    },
    twitter: { card: "summary_large_image", title: socialTitle, description, images: image ? [image] : undefined }
  };
}
