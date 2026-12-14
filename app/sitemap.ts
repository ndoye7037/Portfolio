import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/siteUrl";

// Site d'une seule page : une seule URL.
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: `${siteUrl}/`, lastModified: new Date() }];
}
