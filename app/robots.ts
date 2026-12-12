import type { MetadataRoute } from "next";

// Indexation autorisée.
// TODO Rokhaya : pas de sitemap tant que l'URL publique du site n'est pas connue
// (un sitemap exige des URL absolues). À ajouter avec NEXT_PUBLIC_SITE_URL.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
  };
}
