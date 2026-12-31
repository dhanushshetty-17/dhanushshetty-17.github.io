import type { MetadataRoute } from "next";
import { asset, siteOrigin } from "../lib/site";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: siteOrigin ? new URL(asset("/sitemap.xml"), siteOrigin).toString() : undefined
  };
}
