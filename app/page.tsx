import { content } from "@/data/content";

// Phase 1 : page minimale pour valider le socle (polices, couleurs, contenu).
// Phase 2 : remplacée par Header + 5 sections + Footer.
export default function Home() {
  return (
    <main className="container">
      <h1>{content.hero.title}</h1>
      <p>{content.hero.role}</p>
    </main>
  );
}
