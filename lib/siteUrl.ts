// URL publique du site, sans slash final.
// NEXT_PUBLIC_SITE_URL permet de la changer (ex. nom de domaine personnalisé)
// sans toucher au code ; sinon, l'URL Vercel actuelle est utilisée.
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://portfolio01-peach-eight.vercel.app"
).replace(/\/+$/, "");
