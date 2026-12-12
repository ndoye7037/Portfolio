import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google";
import { content } from "@/data/content";
import "./globals.css";

// Polices téléchargées au build et servies par le site lui-même :
// aucune requête vers Google côté visiteur, pas de saut de mise en page.
const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-bricolage",
});

const instrument = Instrument_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-instrument",
});

// TODO Rokhaya : renseigner NEXT_PUBLIC_SITE_URL (voir .env.example).
// Sans elle, pas d'URL absolue dans l'Open Graph.
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

const { site } = content;

export const metadata: Metadata = {
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,
  title: site.title,
  description: site.description,
  authors: [{ name: site.name }],
  openGraph: {
    type: "website",
    locale: "fr_FR",
    title: site.title,
    description: site.description,
    siteName: site.name,
    url: siteUrl ? "/" : undefined,
    // L'image vient de app/opengraph-image.tsx (ajoutée automatiquement par Next).
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f1f4ee" },
    { media: "(prefers-color-scheme: dark)", color: "#0d1815" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr" className={`${bricolage.variable} ${instrument.variable}`}>
      <body>{children}</body>
    </html>
  );
}
