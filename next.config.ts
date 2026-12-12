import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Pas d'en-tête "X-Powered-By: Next.js" envoyé aux visiteurs.
  poweredByHeader: false,
  // Racine du projet fixée explicitement : un package-lock.json présent plus
  // haut (dans le dossier utilisateur) trompait la détection automatique.
  turbopack: {
    root: __dirname,
  },
};

export default nextConfig;
