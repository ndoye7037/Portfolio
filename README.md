# Portfolio · Ndeye Rokhaya Ndoye

Portfolio d'une page de Ndeye Rokhaya Ndoye, développeuse Full Stack en recherche d'alternance (3 semaines en entreprise / 1 semaine en cours).

Le site est **statique** : pas de backend, pas de base de données, pas de formulaire. Le contact passe par un lien `mailto`.

## Stack

- **Next.js 16** (App Router), **React 19**, **TypeScript** en mode strict
- **CSS Modules** + `app/globals.css`, sans Tailwind ni librairie d'interface
- Polices via `next/font/google` : Bricolage Grotesque (titres) et Instrument Sans (texte)
- Déploiement prévu sur **Vercel**

## Prérequis

- Node.js **20.9 ou plus récent** (minimum demandé par Next.js 16). Projet testé avec Node 22.14.
- npm

## Installation et commandes

```bash
npm install          # installe les dépendances
npm run dev          # serveur de développement sur http://localhost:3000
npm run lint         # vérifie le code (ESLint)
npx tsc --noEmit     # vérifie les types (aussi : npm run typecheck)
npm run build        # construit le site de production
npm run start        # sert le build de production en local
```

Avant chaque commit, lancer `npm run lint`, `npx tsc --noEmit` et `npm run build`.

## Structure

```
app/
  layout.tsx            langue fr, polices, metadata, Open Graph
  page.tsx              assemble Header, 5 sections, Footer
  not-found.tsx         page 404
  globals.css           couleurs (clair/sombre), focus, mouvement réduit
  opengraph-image.tsx   image d'aperçu générée au build (LinkedIn, Slack…)
  robots.ts             /robots.txt
  icon.svg              favicon
components/
  Header.tsx            navigation fixe (HTML pur)
  MobileMenu.tsx        menu mobile : seul composant client ("use client")
  Footer.tsx
  Section.tsx           gabarit commun : <section> ancrée + titre h2
  Tag.tsx               petite étiquette (compétences, statut de projet)
  sections/             Hero, About, Skills, Projects, Contact
data/
  content.ts            TOUT le contenu texte du site, typé
```

## Modifier le contenu

**Tout le texte vient de `data/content.ts`.** Il n'y a aucun texte à modifier dans les composants. Après une modification, relancer `npm run build` : TypeScript signale toute donnée mal formée.

Les champs optionnels laissés à `undefined` **ne sont pas affichés** : il n'y a jamais de lien vide ou factice. Les commentaires `TODO Rokhaya` indiquent ce qu'il reste à fournir.

| Je veux… | Je modifie dans `data/content.ts` |
|---|---|
| Changer mon LinkedIn ou mon GitHub | `site.linkedin` / `site.github` (icônes dans le Footer, liens dans À propos ; LinkedIn aussi dans Contact) |
| Ajouter le lien GitHub de CampusManager | `github: "https://…"` dans le projet CampusManager |
| Ajouter une photo | déposer l'image dans `public/` puis `about.photo: { src: "/photo.jpg", alt: "…", width: …, height: … }` |
| Ajouter une capture d'écran | déposer l'image dans `public/` puis `image: { src, alt, width, height }` dans le projet |
| Changer le statut de RunTrack | `status: "personal"` (ou `"professional"`) au lieu de `"in-progress"` |
| Ajouter une compétence | ajouter une chaîne dans `items` du groupe concerné |
| Ajouter une étape à la frise | ajouter un objet dans `about.timeline` (du plus récent au plus ancien) |

Statuts de projet possibles : `"personal"` (Projet personnel), `"in-progress"` (En cours) et `"professional"` (Expérience professionnelle).

Les images passent par `next/image`, avec un texte alternatif obligatoire (`alt`).

## Variables d'environnement

Copier `.env.example` en `.env.local` pour le développement local.

| Variable | Rôle |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | URL publique du site (ex. `https://mon-domaine.fr`, sans slash final). Sert de `metadataBase` pour les URL absolues de l'Open Graph. |

Tant qu'elle est vide, le build affiche un avertissement `metadataBase`. Ce n'est pas bloquant.

## Déploiement sur Vercel

1. Pousser le dépôt sur GitHub.
2. Sur [vercel.com](https://vercel.com), choisir **Add New → Project** puis importer le dépôt. Vercel détecte Next.js tout seul : aucun réglage de build à changer.
3. Déployer.
4. Une fois l'URL connue :
   - dans Vercel, aller dans **Settings → Environment Variables**, ajouter `NEXT_PUBLIC_SITE_URL` avec l'URL du site, puis redéployer ;
   - vérifier l'aperçu de partage, par exemple avec l'outil d'inspection de LinkedIn ;
   - mesurer les performances réelles avec [PageSpeed Insights](https://pagespeed.web.dev/).
5. Ajouter le sitemap (voir plus bas).

### Ajouter le sitemap (une fois l'URL connue)

Créer `app/sitemap.ts` :

```ts
import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const url = process.env.NEXT_PUBLIC_SITE_URL;
  return url ? [{ url, lastModified: new Date() }] : [];
}
```

Puis, dans `app/robots.ts`, ajouter la ligne `sitemap` à l'objet retourné :

```ts
return {
  rules: { userAgent: "*", allow: "/" },
  sitemap: `${process.env.NEXT_PUBLIC_SITE_URL}/sitemap.xml`,
};
```

## Accessibilité et qualité

- Un seul `h1`, balises sémantiques (`header`, `nav`, `main`, `section`, `article`, `address`, `footer`), `lang="fr"`.
- Lien « Aller au contenu » au premier appui sur Tab, focus clavier visible partout.
- Menu mobile : `aria-expanded`, fermeture avec Échap, retour du focus sur le bouton.
- `prefers-reduced-motion` respecté : la seule animation (ligne jaune du Hero) et le défilement doux sont désactivés.
- `prefers-color-scheme` : thème sombre automatique.
- Le jaune ne sert jamais de couleur de texte sur fond clair (contraste insuffisant). Il sert de fond, avec du texte foncé.

Mesures locales avec Lighthouse 12 (Edge headless, décembre 2026) :

| Configuration | Performance | Accessibilité | Bonnes pratiques | SEO |
|---|---|---|---|---|
| Bureau | 99 | 100 | 100 | 100 |
| Mobile, CPU calibré pour la machine de test | 93 | 100 | 100 | 100 |
| Mobile, réglage par défaut | 72 | 100 | 100 | 100 |

La machine de test est plus lente que ce qu'attend Lighthouse (`benchmarkIndex` 656, avertissement affiché par Lighthouse lui-même). Le chiffre de référence sera celui de PageSpeed Insights sur le site en ligne.

Un audit axe-core (0 violation) et des tests clavier ont aussi été faits, en clair et en sombre, en mobile et en bureau, avec le menu ouvert.

## USAGE DE L'IA

Ce site a été développé avec **Claude Code**, l'assistant de programmation d'Anthropic, utilisé pour accélérer le travail.

### Ce qui a été fourni par Rokhaya

- Tout le contenu : parcours, expériences, compétences, projets, textes, email.
- Le cahier des charges : stack, structure, palette de couleurs, règles (pas d'information inventée, pas de téléphone, pas de faux lien).
- Les décisions et corrections en cours de route : badge « disponible immédiatement » sans date de rentrée, Mastère à Lyon et non à Paris, pas de sitemap sans URL, pas de tests Vitest.

### Ce qui a été proposé et écrit par l'IA

- Le plan (arborescence, découpage en 5 phases), validé par Rokhaya avant de coder.
- Le code : composants, CSS, typage de `data/content.ts`, image Open Graph.
- Les choix de mise en œuvre :
  - un seul composant client (le menu mobile) ;
  - les champs optionnels pour les liens manquants ;
  - les numéros de couloir en CSS ;
  - la ligne jaune animée avec `stroke-dashoffset`.
- Les vérifications : lint, types, build, Lighthouse, tests clavier et axe-core dans un navigateur piloté par script.
- Les corrections trouvées par ces vérifications : contraste des numéros de couloir, nom accessible du logo, police de l'image Open Graph.

### Ce que Rokhaya a vérifié et compris

<!-- TODO Rokhaya : à rédiger avec tes propres mots. Pistes :
     - ce que tu as relu ligne par ligne (ex. data/content.ts, MobileMenu.tsx) ;
     - ce que tu as testé toi-même (menu mobile sur ton téléphone, mode sombre, clavier) ;
     - ce que tu saurais expliquer en entretien (Server vs Client Components,
       pourquoi un lien absent n'est pas affiché, comment marche l'animation SVG) ;
     - ce que tu as modifié toi-même après coup. -->

_À compléter par Rokhaya._

## À compléter par Rokhaya

- [x] **LinkedIn** et **profil GitHub** : renseignés dans `site.linkedin` et `site.github`
- [ ] **GitHub de CampusManager** : URL du dépôt dans le projet CampusManager (`github`)
- [ ] **Photo** (optionnelle) : image dans `public/` + `about.photo`
- [ ] **Captures d'écran** des projets (optionnelles) : images dans `public/` + `image` dans chaque projet
- [ ] **Statut réel de RunTrack** : reste « En cours » tant que ce n'est pas confirmé
- [ ] **URL du site** : `NEXT_PUBLIC_SITE_URL` dans Vercel, puis ajout du sitemap
- [ ] **Section « Ce que Rokhaya a vérifié et compris »** ci-dessus
